'use server';
import { createClient } from "@/utils/supabase/server";


export async function SaveAction(model: any, record: any, vals: any) {

    const supabase = createClient();

    const { error, data } = await supabase
        .from(model)
        .update(vals)
        .eq('id', record)

    if (error){
        console.error(error);
    }

    return true;

}