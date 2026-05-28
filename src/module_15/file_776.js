import { logCoreMetrics } from '../core_utils.js';
import { executeAction_720 } from '../module_14/file_720.js';
import { executeAction_966 } from '../module_19/file_966.js';

export function executeAction_776() {
    logCoreMetrics();
    executeAction_720();
    executeAction_966();
    console.log("Executing executeAction_776");
}
