"use strict";

(function () {
  const STORAGE_KEY = "assignment_counter_value";

  const countDisplay = document.getElementById("count-value");
  const statusMessage = document.getElementById("status-message");
  const incrementBtn = document.getElementById("increment-btn");
  const decrementBtn = document.getElementById("decrement-btn");
  const resetBtn = document.getElementById("reset-btn");

  /**
   * Read the persisted counter value safely from localStorage.
   * Falls back to 0 if no valid non-negative integer is stored.
   *
   * @returns {number}
   */
  function loadCount() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === null) {
        return 0;
      }

      const parsed = Number.parseInt(saved, 10);
      if (Number.isNaN(parsed) || parsed < 0) {
        return 0;
      }
      return parsed;
    } catch {
      return 0;
    }
  }

  /**
   * Save the current counter value to localStorage.
   *
   * @param {number} value
   */
  function saveCount(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully.
    }
  }

  let count = loadCount();

  function render(message = "") {
    countDisplay.textContent = String(count);
    decrementBtn.disabled = count === 0;
    resetBtn.disabled = count === 0;
    statusMessage.textContent = message;
  }

  function updateCount(nextValue, message = "") {
    count = Math.max(0, nextValue);
    saveCount(count);
    render(message);
  }

  incrementBtn.addEventListener("click", () => {
    updateCount(count + 1);
  });

  decrementBtn.addEventListener("click", () => {
    if (count === 0) {
      render("Count cannot be negative.");
      return;
    }
    updateCount(count - 1);
  });

  resetBtn.addEventListener("click", () => {
    updateCount(0, "Counter reset to 0.");
  });

  // Render initial state on page load.
  render();
})();
