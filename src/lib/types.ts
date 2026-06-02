/**
 * Domain types for the IH RMS kiosk.
 * Mirrors the BRD 4-level location hierarchy: Cluster → Face → Rack → Tray.
 */

export type WarehouseKind = "IH" | "CL";

export interface KioskConfig {
  node: string;
  warehouse: WarehouseKind;
  clusterId: string;
  faceId: string;
  display: {
    floor: string;
    block: string;
    rack: string;
  };
}

export interface Location {
  clusterId: string;
  faceId: string;
  rackId: string;
  trayId: string;
}

export interface Brand {
  id: string;
  name: string;
  origin?: string;
  tagline?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  /** Background swatch used on category cards (CSS background string). */
  swatch?: string;
}

export interface Subcategory {
  id: string;
  name: string;
  categoryId: string;
  swatch?: string;
}

export interface ProductAttribute {
  label: string;
  value: string;
}

export interface ProductMedia {
  type: "image" | "video";
  url: string;
  caption?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brandId: string;
  categoryId: string;
  subcategoryId: string;
  swatch: string;
  description: string;
  attributes: ProductAttribute[];
  media: ProductMedia[];
  location: Location;
  tags: string[];
}

export type DeliveryChannel = "email" | "whatsapp" | "dashboard";

export interface BomItem {
  productId: string;
  addedAt: number;
  note?: string;
}

export interface BomSession {
  memberId: string | null;
  identifier: string | null;
  items: BomItem[];
  startedAt: number | null;
}
