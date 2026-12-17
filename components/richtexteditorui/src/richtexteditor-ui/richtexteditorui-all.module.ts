import { NgModule, ValueProvider } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RichTextEditorUIComponent } from './richtexteditorui.component';
import { RichTextEditorUIModule } from './richtexteditorui.module';





/**
 * NgModule definition for the RichTextEditorUI component with providers.
 */
@NgModule({
    imports: [CommonModule, RichTextEditorUIModule],
    exports: [
        RichTextEditorUIModule
    ],
    providers:[
        
    ]
})
export class RichTextEditorUIAllModule { }