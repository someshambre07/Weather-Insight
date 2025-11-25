/**
 * Simple in-memory LRU cache with TTL (time to live).
 * This is suitable for a coding challenge / demo.
 * For production systems, consider using Redis or another external cache.
 */
class LRUCache {
  /**
   * @param {number} maxEntries - maximum number of entries in cache
   * @param {number} ttlMs - time-to-live in milliseconds
   */
  constructor(maxEntries = 100, ttlMs = 5 * 60 * 1000) {
    this.maxEntries = maxEntries;
    this.ttlMs = ttlMs;
    this.map = new Map(); // key -> { value, createdAt }
  }

  _isExpired(entry) {
    if (!entry) return true;
    const age = Date.now() - entry.createdAt;
    return age > this.ttlMs;
  }

  /**
   * Get value from cache by key.
   * Returns undefined if not found or expired.
   */
  get(key) {
    const entry = this.map.get(key);
    if (!entry) return undefined;

    if (this._isExpired(entry)) {
      this.map.delete(key);
      return undefined;
    }

    // Refresh LRU order: delete + set to move to end
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }

  /**
   * Set value in cache.
   */
  set(key, value) {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.maxEntries) {
      // remove least-recently-used (first key in Map)
      const oldestKey = this.map.keys().next().value;
      if (oldestKey !== undefined) {
        this.map.delete(oldestKey);
      }
    }

    this.map.set(key, {
      value,
      createdAt: Date.now()
    });
  }

  /**
   * Clear all entries.
   */
  clear() {
    this.map.clear();
  }

  /**
   * Get current number of entries.
   */
  size() {
    return this.map.size;
  }
}

module.exports = LRUCache;
