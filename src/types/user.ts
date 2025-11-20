export type TypeUser = 'fizl' | 'uril';

export function isTypeUser(obj: any): obj is TypeUser {
    return obj === 'fizl' || obj === 'uril'; 
}