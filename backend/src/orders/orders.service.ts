import { Injectable, NotFoundException } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
    constructor(private readonly prisma: PrismaService) { }

    async create(dto: CreateOrderDto) {
        const product = await this.prisma.product.findUnique({
            where: { id: dto.productId },
        });

        if (!product) {
            throw new NotFoundException(`Produk #${dto.productId} tidak ditemukan`);
        }

        const totalPrice = product.price * dto.quantityKg;

        return this.prisma.order.create({
            data: {
                customerName: dto.customerName,
                customerPhone: dto.customerPhone,
                productId: dto.productId,
                quantityKg: dto.quantityKg,
                totalPrice,
                pickupDate: new Date(dto.pickupDate),
                pickupTime: dto.pickupTime,
                notes: dto.notes,
                status: OrderStatus.PENDING,
                isRead: false,
            },
            include: { product: true },
        });
    }

    findAll() {
        return this.prisma.order.findMany({
            include: { product: true },
            orderBy: { createdAt: 'desc' },
        });
    }

    async getUnreadCount() {
        const unreadCount = await this.prisma.order.count({
            where: { isRead: false },
        });
        return { unreadCount };
    }

    async updateStatus(id: number, status: OrderStatus) {
        const existing = await this.prisma.order.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundException(`Pesanan #${id} tidak ditemukan`);
        }

        return this.prisma.order.update({
            where: { id },
            data: { status },
            include: { product: true },
        });
    }

    async markAsRead(id: number) {
        const existing = await this.prisma.order.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundException(`Pesanan #${id} tidak ditemukan`);
        }

        return this.prisma.order.update({
            where: { id },
            data: { isRead: true },
            include: { product: true },
        });
    }

    async markAllAsRead() {
        await this.prisma.order.updateMany({
            where: { isRead: false },
            data: { isRead: true },
        });
        return { success: true };
    }
}