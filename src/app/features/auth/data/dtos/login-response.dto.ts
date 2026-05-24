export interface LoginResponseDto {
  readonly result: boolean;
  readonly message: string;
  readonly token?: string;
}
