export interface Iregister{
    email : string,
    password : string,
    userRole : TuserRole
}

export interface Ilogin{
    email : string,
    password : string
}

export type TuserRole = 'buyer' | 'admin' | 'superAdmin'