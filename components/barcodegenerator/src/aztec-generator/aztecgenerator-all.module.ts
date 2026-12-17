import { NgModule, ValueProvider } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AztecGeneratorComponent } from './aztecgenerator.component';
import { AztecGeneratorModule } from './aztecgenerator.module';





/**
 * NgModule definition for the AztecGenerator component with providers.
 */
@NgModule({
    imports: [CommonModule, AztecGeneratorModule],
    exports: [
        AztecGeneratorModule
    ],
    providers:[
        
    ]
})
export class AztecGeneratorAllModule { }