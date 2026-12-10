import type {
  DeliveryZoneConfig,
  DeliveryZoneId,
  OrderStatusId,
  OrderStatusMeta,
} from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD = 500_000;

export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    id: "ub-standard",
    name: "Улаанбаатар хот · Стандарт хүргэлт",
    subtitle: "24–48 цагийн дотор",
    fee: 5_000,
    freeOver: FREE_DELIVERY_THRESHOLD,
    eta: "24–48 цаг",
    description:
      "lworganic.mn үндсэн тариф: Захиалга баталгаажсанаас хойш 24–48 цагийн дотор хүргэнэ. 500,000₮-өөс дээш захиалгад хүргэлт үнэгүй.",
  },
  {
    id: "ub-express",
    name: "Улаанбаатар хот · А бүс / Яаралтай",
    subtitle: "Өдөртөө эсвэл 24 цагт",
    fee: 10_000,
    freeOver: FREE_DELIVERY_THRESHOLD,
    eta: "Өдөртөө – 24 цаг",
    description:
      "Баярын өдөр, төрсөн өдрийн бэлгийн шуурхай болон захын бүсийн тусгай хүргэлт. 500,000₮-өөс дээш үнэгүй.",
  },
  {
    id: "countryside",
    name: "Хөдөө орон нутаг · Шуудан / Унаа",
    subtitle: "Монгол шуудан, Нарантуулын өргөтгөл",
    fee: 10_000,
    freeOver: null,
    eta: "2–5 ажлын өдөр",
    description:
      "Хөдөө орон нутаг руу Монгол шуудан болон Нарантуулын өргөтгөлийн унаанд найдвартай савлан хүлээлгэн өгнө.",
  },
  {
    id: "pickup",
    name: "Урлангаас өөрөө авах (Үнэгүй)",
    subtitle: "БЗД, 1-р хороо, Сансар 14-01",
    fee: 0,
    freeOver: 0,
    eta: "Бэлэн болсон даруйд",
    description:
      "LW Organic DIY House урлангаас (БЗД, 1-р хороо, Сансар 14-01, утас 99175760) цаг тохирон ирж авна.",
  },
];

export const ORDER_STATUSES: Record<OrderStatusId, OrderStatusMeta> = {
  pending_payment: {
    id: "pending_payment",
    label: "Төлбөр хүлээгдэж байна",
    description: "Төлбөр 100% баталгаажсанаар таны лаа, бэлгийн захиалга эхэлнэ.",
    step: 1,
    color: "bg-[#C89B45]/18 text-[#7A5613] border-[#C89B45]/40",
  },
  paid: {
    id: "paid",
    label: "Төлбөр төлөгдсөн",
    description: "Төлбөр амжилттай хүлээн авч, eBarimt баримт үүсгэгдлээ.",
    step: 2,
    color: "bg-[#197A5B]/15 text-[#115E45] border-[#197A5B]/35",
  },
  confirmed: {
    id: "confirmed",
    label: "Захиалга баталгаажсан",
    description: "LW Organic урлан таны захиалгыг хүлээн авч баталгаажууллаа.",
    step: 3,
    color: "bg-[#6B2D5C]/15 text-[#5B214E] border-[#6B2D5C]/35",
  },
  preparing: {
    id: "preparing",
    label: "Урлаж / Бэлгийн савлагаа хийж байна",
    description: "Лааг гараар шалгаж, торгон тууз, хайрцаг, ил захидлаар нямбай боож байна.",
    step: 4,
    color: "bg-[#8E2443]/15 text-[#8E2443] border-[#8E2443]/35",
  },
  shipped: {
    id: "shipped",
    label: "Хүргэлтэд гарсан",
    description: "Таны бэлгийн багц хүргэлтийн жолооч эсвэл орон нутгийн шууданд шилжлээ.",
    step: 5,
    color: "bg-[#28666E]/15 text-[#1D4E55] border-[#28666E]/35",
  },
  delivered: {
    id: "delivered",
    label: "Амжилттай хүргэгдсэн",
    description: "Захиалга хүлээн авагчид бүрэн бүтэн хүрлээ. Баярлалаа!",
    step: 6,
    color: "bg-[#197A5B]/20 text-[#0F4F3A] border-[#197A5B]/45",
  },
  cancelled: {
    id: "cancelled",
    label: "Цуцлагдсан",
    description: "Энэхүү захиалга цуцлагдсан байна.",
    step: 0,
    color: "bg-red-900/12 text-red-900 border-red-900/30",
  },
};

export const UB_DISTRICTS = [
  "Баянзүрх дүүрэг (БЗД)",
  "Сүхбаатар дүүрэг (СБД)",
  "Чингэлтэй дүүрэг (ЧД)",
  "Хан-Уул дүүрэг (ХУД)",
  "Баянгол дүүрэг (БГД)",
  "Сонгинохайрхан дүүрэг (СХД)",
  "Налайх дүүрэг",
  "Орон нутаг",
];

export const BANK_TRANSFER_INFO = {
  bankName: "Хаан Банк (LW Organic DIY House)",
  accountHolder: "LW Organic (БЗД, Сансар урлан)",
  phone: "99175760",
  note: "Гүйлгээний утга дээр захиалгын дугаар болон утасны дугаараа заавал бичнэ үү. Төлбөр 100% шилжсэнээр захиалга баталгаажна.",
};

export function getDeliveryZone(id: DeliveryZoneId): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.id === id) ?? DELIVERY_ZONES[0];
}

export function calculateDeliveryFee(zoneId: DeliveryZoneId, subtotal: number): number {
  const zone = getDeliveryZone(zoneId);
  if (zone.fee === 0) return 0;
  if (zone.freeOver !== null && subtotal >= zone.freeOver) return 0;
  return zone.fee;
}
