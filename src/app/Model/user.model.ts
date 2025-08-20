export interface User {
    id: string,
    username: string,
    role: string
}

export interface FormTemplate {
    id: number;
    name: string;
    description: string;
    fields? : FormField[]
  
}

export interface FormField {
    id: number;
    type: 'text' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date';
    name: string
    label: string;
    required: boolean;
    helpText?: string;
    options?: string[]; // for select, checkbox, radio
    validation?: {
        minLength?: number;
        maxLength?: number;
        pattern?: string;
    };
    value?: any;
}