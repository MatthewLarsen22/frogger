export class EntityManager {
    constructor() {
        this.nextId = 0;
        this.entities = new Set();
        this.components = new Map();
    }

    createEntity() {
        const id = this.nextId++;
        this.entities.add(id);
        return id;
    }

    destroyEntity(id) {
        this.entities.delete(id);
        for (const componentMap of this.components.values()) {
            componentMap.delete(id);
        }
    }

    hasComponent(entityId, componentName) {
        const bucket = this.components.get(componentName);
        return bucket ? bucket.has(entityId) : false;
    }

    addComponent(entityId, componentName, data) {
        if (!this.components.has(componentName)) {
            this.components.set(componentName, new Map());
        }
        this.components.get(componentName).set(entityId, data);
    }

    removeComponent(entityId, componentName) {
        const bucket = this.components.get(componentName);
        if (bucket) {
            bucket.delete(entityId);
        }
    }

    getComponent(entityId, componentName) {
        const bucket = this.components.get(componentName);
        return bucket ? bucket.get(entityId) : null;
    }

    getEntitiesWith(...componentNames) {
        if (componentNames.length === 0) return [];

        const sortedBuckets = componentNames
          .map(name => this.components.get(name) || new Map())
          .sort((a, b) => a.size - b.size);

        const [smallestBucket, ...otherBuckets] = sortedBuckets;
        const results = [];

        for (const [id] of smallestBucket) {
            if (otherBuckets.every(bucket => bucket.has(id))) {
                results.push(id);
            }
        }

        return results;
    }
}