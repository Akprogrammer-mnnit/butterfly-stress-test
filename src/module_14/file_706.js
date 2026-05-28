import { logCoreMetrics } from '../core_utils.js';
import { executeAction_954 } from '../module_19/file_954.js';
import { executeAction_651 } from '../module_13/file_651.js';
import { executeAction_504 } from '../module_10/file_504.js';

export function executeAction_706() {
    logCoreMetrics();
    executeAction_954();
    executeAction_651();
    executeAction_504();
    console.log("Executing executeAction_706");
}
