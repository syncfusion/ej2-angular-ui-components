import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AztecGeneratorComponent } from './aztecgenerator.component';

const AZTECGENERATOR_DIRECTIVES = [
    AztecGeneratorComponent
];

/**
 * NgModule definition for the AztecGenerator component.
 * Re-exports standalone AztecGenerator component and directives so existing apps can keep using:
 * `imports: [AztecGeneratorModule]`
 */
@NgModule({
    imports: [CommonModule, ...AZTECGENERATOR_DIRECTIVES],
    exports: [...AZTECGENERATOR_DIRECTIVES]
})
export class AztecGeneratorModule { }