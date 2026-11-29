export type CarePlanCategory = "terapia" | "nutricion" | "cuidador";

export type CarePlanStatus = "activo" | "pausado" | "completado";

export interface CarePlan {
  _id: string;
  userId: string;
  titulo: string;
  descripcion: string;
  categoria: CarePlanCategory;
  frecuencia: string;
  estado: CarePlanStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CarePlanInput {
  titulo: string;
  descripcion: string;
  categoria: CarePlanCategory;
  frecuencia: string;
  estado: CarePlanStatus;
}

export interface CarePlansResponse {
  plans: CarePlan[];
}

export interface CarePlanResponse {
  message?: string;
  plan: CarePlan;
}