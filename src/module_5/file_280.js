import { logCoreMetrics } from '../core_utils.js';
import { executeAction_813 } from '../module_16/file_813.js';
import { executeAction_188 } from '../module_3/file_188.js';

export function executeAction_280() {
    logCoreMetrics();
    executeAction_813();
    executeAction_188();
    console.log("Executing executeAction_280");
}
