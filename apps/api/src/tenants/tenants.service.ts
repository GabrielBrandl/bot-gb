import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

export type DaySchedule = { open: string; close: string } | null;
export type BusinessSchedule = {
  sun?: DaySchedule;
  mon?: DaySchedule;
  tue?: DaySchedule;
  wed?: DaySchedule;
  thu?: DaySchedule;
  fri?: DaySchedule;
  sat?: DaySchedule;
};

@Injectable()
export class TenantsService {
  constructor(private readonly prisma: PrismaService) {}

  async getById(tenantId: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
      select: {
        id: true,
        name: true,
        slug: true,
        logoUrl: true,
        primaryColor: true,
        plan: true,
        maxAgents: true,
        maxInstances: true,
        createdAt: true,
      },
    });

    if (!tenant) {
      throw new NotFoundException("Empresa não encontrada");
    }

    return tenant;
  }

  async update(
    tenantId: string,
    data: Partial<{ name: string; logoUrl: string; primaryColor: string; plan: string }>,
  ) {
    await this.getById(tenantId);
    return this.prisma.tenant.update({
      where: { id: tenantId },
      data,
      select: {
        id: true,
        name: true,
        slug: true,
        logoUrl: true,
        primaryColor: true,
        plan: true,
        maxAgents: true,
        maxInstances: true,
        createdAt: true,
      },
    });
  }

  async getBusinessHours(tenantId: string) {
    await this.getById(tenantId);
    const hours = await this.prisma.businessHours.findUnique({ where: { tenantId } });
    if (!hours) {
      return {
        timezone: "America/Manaus",
        awayMessage:
          "Obrigado pelo contato! No momento estamos fora do horário. Retornaremos em breve.",
        schedule: null as BusinessSchedule | null,
        alwaysOpen: true,
      };
    }
    const schedule = hours.schedule as BusinessSchedule;
    return {
      timezone: hours.timezone,
      awayMessage: hours.awayMessage,
      schedule,
      alwaysOpen: this.isAlwaysOpen(schedule),
    };
  }

  async updateBusinessHours(
    tenantId: string,
    data: {
      timezone?: string;
      awayMessage?: string;
      schedule?: BusinessSchedule;
      alwaysOpen?: boolean;
    },
  ) {
    await this.getById(tenantId);
    const schedule =
      data.alwaysOpen === true
        ? this.alwaysOpenSchedule()
        : (data.schedule ?? this.alwaysOpenSchedule());

    return this.prisma.businessHours.upsert({
      where: { tenantId },
      create: {
        tenantId,
        timezone: data.timezone ?? "America/Manaus",
        awayMessage:
          data.awayMessage ??
          "Obrigado pelo contato! No momento estamos fora do horário. Retornaremos em breve.",
        schedule,
      },
      update: {
        ...(data.timezone ? { timezone: data.timezone } : {}),
        ...(data.awayMessage !== undefined ? { awayMessage: data.awayMessage } : {}),
        schedule,
      },
    });
  }

  private alwaysOpenSchedule(): BusinessSchedule {
    const slot = { open: "00:00", close: "23:59" };
    return { sun: slot, mon: slot, tue: slot, wed: slot, thu: slot, fri: slot, sat: slot };
  }

  private isAlwaysOpen(schedule: BusinessSchedule | null | undefined): boolean {
    if (!schedule) return true;
    const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;
    return days.every((d) => {
      const slot = schedule[d];
      return Boolean(slot && slot.open === "00:00" && (slot.close === "23:59" || slot.close === "24:00"));
    });
  }
}
