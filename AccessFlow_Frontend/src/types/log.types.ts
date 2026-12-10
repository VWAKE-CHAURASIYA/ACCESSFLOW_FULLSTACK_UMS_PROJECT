//STEP 49: CREATE AN INTERFACE FOR LOG TYPE, SIMILARLY CREATE AUTH.TYPE.TS, AND SO ON... 

export interface ILogDto {
    createdAt:string;
    userName:string;
    description: string;
}