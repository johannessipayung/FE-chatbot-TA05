import { NextResponse } from 'next/server';
import { authValidation } from '@/lib/zod/auth.schema';

const API_URL =
    process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';

export async function POST(
    req: Request
){

    try{

        const body =
        await req.json();

        const parsed =
        authValidation
        .register
        .safeParse(
            body
        );

        if(
            !parsed.success
        ){

            return NextResponse.json(
                {
                    error:
                    parsed.error
                    .errors[0]
                    ?.message
                },
                {
                    status:400
                }
            );
        }

        const {
            name,
            email,
            password
        }=parsed.data;

        const response=
        await fetch(
            `${API_URL}/auth/register`,
            {
                method:'POST',

                headers:{
                    'Content-Type':
                    'application/json'
                },

                body:JSON.stringify({

                    name,
                    email,
                    password

                })

            }
        );

        const data=
        await response.json();

        if(
            !response.ok
        ){

            let message=
            "Register gagal";

            if(
                typeof data.detail
                ==="string"
            ){

                message=
                data.detail;

            }

            return NextResponse.json(
                {
                    error:
                    message
                },
                {
                    status:
                    response.status
                }
            );

        }

        return NextResponse.json(
            data,
            {
                status:201
            }
        );

    }catch(error){

        console.error(
            error
        );

        return NextResponse.json(
            {
                error:
                "Internal server error"
            },
            {
                status:500
            }
        );

    }

}