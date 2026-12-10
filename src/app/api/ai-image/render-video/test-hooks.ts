export type RenderRouteTestHooks = {
    runFfmpeg?: (args: string[]) => Promise<void>;
    readOutputFile?: (filePath: string) => Promise<Buffer>;
};

let testHooks: RenderRouteTestHooks = {};

export function getAiImageRenderRouteTestHooks(): RenderRouteTestHooks {
    return testHooks;
}

export function setAiImageRenderRouteTestHooks(hooks: RenderRouteTestHooks) {
    testHooks = hooks;
}
