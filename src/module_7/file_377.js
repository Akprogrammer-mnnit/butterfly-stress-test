import { logCoreMetrics } from '../core_utils.js';
import { executeAction_636 } from '../module_12/file_636.js';
import { executeAction_833 } from '../module_16/file_833.js';

export function executeAction_377() {
    logCoreMetrics();
    executeAction_636();
    executeAction_833();
    console.log("Executing executeAction_377");
}
