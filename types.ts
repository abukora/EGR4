
// Data Models based on the provided GAS schema

export interface Tenant {
  id: string;             // TenantID
  name: string;           // اسم_المستأجر
  newspaper: string;      // الجريدة
  identity: string;       // رقم_الهوية
  phone: string;          // رقم_الهاتف
  waqf: string;           // الوقف
  district: string;       // الناحية
  totalArea: {            // الفدان، القيراط، السهم
    feddan: number;
    qirat: number;
    sahm: number;
  };
  notes: string;          // ملاحظات (New)
  regDate: string;        // تاريخ_التسجيل
}

export interface Land {
  id: string;             // LandID
  tenantId: string;       // TenantID
  district: string;       // الناحية
  name: string;           // الحوض
  areaSqM: number;        // المساحة_م2 (New)
  area: {                 // الفدان، القيراط، السهم
    feddan: number;
    qirat: number;
    sahm: number;
  };
  locationLink: string;   // رابط_الموقع (New)
  infringementStatus: string; // حالة_التعدي (New)
}

export type RentStatus = 'Paid' | 'Partial' | 'Unpaid';

export interface Rent {
  id: string;             // RentID
  tenantId: string;       // TenantID
  year: string;           // السنة
  rentalValue: number;    // القيمة_الإيجار (New/Base Value)
  amountDue: number;      // المبلغ_المستحق (Current Debt)
  paid: number;           // المدفوع
  remaining: number;      // المتبقي
  status: RentStatus;     // حالة_الدفع
}

export interface Infringement {
  id: string;             // InfID
  tenantId: string;       // TenantID
  landId: string;         // LandID (New Link)
  date: string;           // تاريخ_التعدي
  area: {                 // الفدان، القيراط، السهم (New structure)
    feddan: number;
    qirat: number;
    sahm: number;
  };
  areaSqM: number;        // المساحة_م2 (New)
  description: string;    // الوصف (Replaced 'type')
  imageLink: string;      // رابط_الصورة (New)
  removalStatus: string;  // حالة_الإزالة (Renamed from status)
}

export interface Document {
  id: string;             // DocID
  tenantId: string;       // TenantID
  docNum: string;         // رقم_الوثيقة
  type: string;           // نوع_الوثيقة
  date: string;           // تاريخ_الوثيقة
  fileLink: string;       // رابط_الملف
  description: string;    // وصف_الوثيقة
  entity: string;         // الجهة
  status: string;         // الحالة
}

export interface Bill {
  id: string;             // DocID (in bills sheet)
  tenantId: string;       // TenantID
  rentId: string;         // Linked to Rent for logic (Internal)
  payer: string;          // اسم_المسدد
  date: string;           // التاريخ
  type: string;           // النوع
  receiptNumber: string;  // رقم_القسيمة
  amount: number;         // Amount (Implicit in logic)
  notes: string;          // ملاحظات
}

export interface DashboardStats {
  totalTenants: number;
  totalLands: number;
  totalInfringements: number;
  totalDebt: number;
}
