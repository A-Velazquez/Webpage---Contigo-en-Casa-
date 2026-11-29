import { apiRequest } from "@/lib/api/apiClient";
import type {
  CarePlanInput,
  CarePlanResponse,
  CarePlansResponse,
} from "@/types/carePlan";

// Obtener todos los planes del usuario autenticado.
export function getCarePlans(): Promise<CarePlansResponse> {
  return apiRequest<CarePlansResponse>("/api/care-plans");
}

// Obtener un plan específico.
export function getCarePlan(id: string): Promise<CarePlanResponse> {
  return apiRequest<CarePlanResponse>(
    `/api/care-plans/${encodeURIComponent(id)}`
  );
}

// Crear un plan.
export function createCarePlan(
  data: CarePlanInput
): Promise<CarePlanResponse> {
  return apiRequest<CarePlanResponse>("/api/care-plans", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Actualizar un plan.
export function updateCarePlan(
  id: string,
  data: CarePlanInput
): Promise<CarePlanResponse> {
  return apiRequest<CarePlanResponse>(
    `/api/care-plans/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );
}

// Eliminar un plan.
export function deleteCarePlan(id: string): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(
    `/api/care-plans/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );
}