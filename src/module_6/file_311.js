import { logCoreMetrics } from '../core_utils.js';
import { executeAction_617 } from '../module_12/file_617.js';
import { executeAction_483 } from '../module_9/file_483.js';

export function executeAction_311() {
    logCoreMetrics();
    executeAction_617();
    executeAction_483();
    console.log("Executing executeAction_311");
}
