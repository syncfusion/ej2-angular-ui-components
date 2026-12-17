import { NgModule, ValueProvider } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemDirective, ItemsDirective } from './items.directive';
import { EmojiPickerComponent } from './emojipicker.component';
import { EmojiPickerModule } from './emojipicker.module';





/**
 * NgModule definition for the EmojiPicker component with providers.
 */
@NgModule({
    imports: [CommonModule, EmojiPickerModule],
    exports: [
        EmojiPickerModule
    ],
    providers:[
        
    ]
})
export class EmojiPickerAllModule { }