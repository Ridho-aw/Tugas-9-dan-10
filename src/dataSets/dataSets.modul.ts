import { Module } from '@nestjs/common';
import { DatasetsController } from './dataSets.controller.js'; 

@Module({
    controllers: [DatasetsController],
})
export class DatasetsModule { }