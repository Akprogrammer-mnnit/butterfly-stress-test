import { logCoreMetrics } from '../core_utils.js';
import { executeAction_513 } from '../module_10/file_513.js';
import { executeAction_698 } from '../module_13/file_698.js';
import { executeAction_640 } from '../module_12/file_640.js';
import { executeAction_380 } from '../module_7/file_380.js';
import { executeAction_712 } from '../module_14/file_712.js';

export function executeAction_780() {
    logCoreMetrics();
    executeAction_513();
    executeAction_698();
    executeAction_640();
    executeAction_380();
    executeAction_712();
    console.log("Executing executeAction_780");
}
