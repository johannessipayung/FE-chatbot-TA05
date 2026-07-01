import { NextResponse } from 'next/server';
import { validateLogin } from '@/lib/auth';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

export async function POST(req: Request) {

    try{

        const body=await req.json();

        const parsed=validateLogin(
            body
        );

        if(!parsed.success){

            return NextResponse.json(
                {
                    error:parsed.error.format()
                },
                {
                    status:400
                }
            );
        }

        const {
            email,
            password
        }=parsed.data;

        const response=await fetch(
            `${API_URL}/auth/login`,
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                // ensure we forward cookies if backend requires credentials
                credentials: 'include',
                body:JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data=await response.json();

        if(!response.ok){

            return NextResponse.json(
                {
                    error:data.detail
                },
                {
                    status:response.status
                }
            );
        }

        // forward Set-Cookie header from backend (if any) so browser stores cookie
        const setCookie = response.headers.get('set-cookie');

        const headers: Record<string,string> = {};

        if (setCookie) {
            headers['set-cookie'] = setCookie;
        }

        return NextResponse.json(
            data,
            {
                status:200,
                headers
            }
        );

    }catch(error){

        console.error(error);

        return NextResponse.json(
            {
                error:"Login failed"
            },
            {
                status:500
            }
        );
    }
}