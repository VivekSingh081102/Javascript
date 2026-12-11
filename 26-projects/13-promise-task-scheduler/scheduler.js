// Project 13: Promise-Based Priority & Concurrency Task Scheduler (Environment: Node.js)
"use strict";

const { EventEmitter } = require("node:events");

class TaskScheduler extends EventEmitter {
  #concurrency;
  #running = 0;
  #queue = [];

  constructor({ concurrency = 2 } = {}) {
    super();
    if (!Number.isInteger(concurrency) || concurrency < 1) {
      throw new RangeError("concurrency must be a positive integer");
    }
    this.#concurrency = concurrency;
  }

  schedule(taskFn, { priority = 0, retries = 0, signal } = {}) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        return reject(new Error("Task aborted before start"));
      }
      const entry = { taskFn, priority, retries, signal, resolve, reject };
      this.#queue.push(entry);
      // Higher priority executes first; FIFO preserved for equal priority via stable sort
      this.#queue.sort((a, b) => b.priority - a.priority);
      this.#pump();
    });
  }

  #pump() {
    while (this.#running < this.#concurrency && this.#queue.length > 0) {
      const entry = this.#queue.shift();
      this.#runEntry(entry);
    }
  }

  async #runEntry(entry) {
    if (entry.signal?.aborted) {
      entry.reject(new Error("Task aborted"));
      this.#pump();
      return;
    }

    this.#running++;
    this.emit("started", { running: this.#running, queued: this.#queue.length });

    try {
      let attempt = 0;
      while (true) {
        try {
          const result = await entry.taskFn();
          entry.resolve(result);
          break;
        } catch (err) {
          if (attempt >= entry.retries || entry.signal?.aborted) {
            entry.reject(err);
            break;
          }
          attempt++;
        }
      }
    } finally {
      this.#running--;
      this.emit("finished", { running: this.#running, queued: this.#queue.length });
      if (this.#running === 0 && this.#queue.length === 0) {
        this.emit("idle");
      }
      this.#pump();
    }
  }
}

module.exports = { TaskScheduler };
