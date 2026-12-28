import {
    IsDateString,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';

export class CreateOrderDto {
    @IsString()
    @IsNotEmpty()
    customerName!: string;

    @IsString()
    @IsNotEmpty()
    customerPhone!: string;

    @IsInt()
    @Min(1)
    productId!: number;

    @IsInt()
    @Min(1)
    quantityKg!: number;

    @IsDateString()
    pickupDate!: string;

    @IsString()
    @IsNotEmpty()
    pickupTime!: string;

    @IsString()
    @IsOptional()
    notes?: string;
}