import { logCoreMetrics } from '../core_utils.js';
import { executeAction_643 } from '../module_12/file_643.js';
import { executeAction_403 } from '../module_8/file_403.js';
import { executeAction_337 } from '../module_6/file_337.js';
import { executeAction_581 } from '../module_11/file_581.js';
import { executeAction_290 } from '../module_5/file_290.js';

export function executeAction_260() {
    logCoreMetrics();
    executeAction_643();
    executeAction_403();
    executeAction_337();
    executeAction_581();
    executeAction_290();
    console.log("Executing executeAction_260");
}
