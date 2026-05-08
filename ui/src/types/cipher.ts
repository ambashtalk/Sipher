export type SpecialCharsOption = "keep" | "strip_keep_spaces" | "strip_all";
export type CaseOption = "preserve" | "upper" | "lower";

export interface CipherOptions {
  special_chars: SpecialCharsOption;
  case: CaseOption;
}

export interface CipherRequest {
  text: str;
  mode: "encrypt" | "decrypt";
  options?: CipherOptions;
  params?: Record<string, any>;
}

export interface CipherResponse {
  result: string;
}

export interface CipherConfig {
  name: string;
  label: string;
  description: string;
  params: {
    name: string;
    label: string;
    type: "number" | "text";
    defaultValue: any;
  }[];
}
