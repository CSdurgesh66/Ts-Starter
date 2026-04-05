import { AsyncLocalStorage } from "async_hooks";


type AsyncLocalStorageType = {
    correlationId: string
}


// AsyncLocalStorage -> request-level global storage

export const asyncLocalStroge = new AsyncLocalStorage<AsyncLocalStorageType>();


export const getCorrelationId = () => {
    const asyncStore = asyncLocalStroge.getStore();

    return asyncStore?.correlationId || 'unknown-error-correlation-id';
}