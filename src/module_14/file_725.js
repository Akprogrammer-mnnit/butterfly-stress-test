import { logCoreMetrics } from '../core_utils.js';
import { executeAction_488 } from '../module_9/file_488.js';
import { executeAction_136 } from '../module_2/file_136.js';
import { executeAction_811 } from '../module_16/file_811.js';
import { executeAction_632 } from '../module_12/file_632.js';

export function executeAction_725() {
    logCoreMetrics();
    executeAction_488();
    executeAction_136();
    executeAction_811();
    executeAction_632();
    console.log("Executing executeAction_725");
}
