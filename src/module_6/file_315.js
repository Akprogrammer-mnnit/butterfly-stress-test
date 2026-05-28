import { logCoreMetrics } from '../core_utils.js';
import { executeAction_892 } from '../module_17/file_892.js';
import { executeAction_404 } from '../module_8/file_404.js';

export function executeAction_315() {
    logCoreMetrics();
    executeAction_892();
    executeAction_404();
    console.log("Executing executeAction_315");
}
