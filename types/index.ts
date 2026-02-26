export interface Room {
  id: string;
  roomNo: string;
  capacity: number;
  hasAC: boolean;
  hasWashroom: boolean;
}

export interface AllocationRequest {
  students: number;
  needAC: boolean;
  needWashroom: boolean;
}

export interface AllocationResult {
  success: boolean;
  room?: Room;
  message: string;
}
