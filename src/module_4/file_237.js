import { logCoreMetrics } from '../core_utils.js';
import { executeAction_836 } from '../module_16/file_836.js';
import { executeAction_257 } from '../module_5/file_257.js';
import { executeAction_704 } from '../module_14/file_704.js';

export function executeAction_237() {
    logCoreMetrics();
    executeAction_836();
    executeAction_257();
    executeAction_704();
    console.log("Executing executeAction_237");
}
