from fastapi import APIRouter, HTTPException
from app.schemas import CipherRequest, CipherResponse
from app.utils import apply_output_options
from app.services import (
    affine, atbash, baconian, caesar,
    playfair, polybius_square, rot13,
    vigenere, xor
)

router = APIRouter()

def handle_cipher(cipher_name: str, request: CipherRequest):
    text = request.text
    mode = request.mode
    params = request.params

    try:
        if cipher_name == "affine":
            a = params.get("a")
            b = params.get("b")
            if a is None or b is None:
                raise HTTPException(status_code=400, detail="Affine cipher requires 'a' and 'b' parameters")
            # a must be coprime with 26
            from math import gcd
            if gcd(int(a), 26) != 1:
                raise HTTPException(status_code=400, detail="Invalid key: 'a' must be coprime with 26")
            result = affine.encrypt(text, int(a), int(b)) if mode == "encrypt" else affine.decrypt(text, int(a), int(b))

        elif cipher_name == "atbash":
            result = atbash.encrypt(text) if mode == "encrypt" else atbash.decrypt(text)

        elif cipher_name == "baconian":
            result = baconian.encrypt(text) if mode == "encrypt" else baconian.decrypt(text)

        elif cipher_name == "caesar":
            shift = params.get("shift")
            if shift is None:
                raise HTTPException(status_code=400, detail="Caesar cipher requires 'shift' parameter")
            result = caesar.encrypt(text, int(shift)) if mode == "encrypt" else caesar.decrypt(text, int(shift))

        elif cipher_name == "playfair":
            key = params.get("key", "")
            result = playfair.encrypt(text, key) if mode == "encrypt" else playfair.decrypt(text, key)

        elif cipher_name == "polybius_square":
            result = polybius_square.encrypt(text) if mode == "encrypt" else polybius_square.decrypt(text)

        elif cipher_name == "rot13":
            result = rot13.encrypt(text) if mode == "encrypt" else rot13.decrypt(text)

        elif cipher_name == "vigenere":
            key = params.get("key")
            if not key:
                raise HTTPException(status_code=400, detail="Vigenere cipher requires 'key' parameter")
            result = vigenere.encrypt(text, key) if mode == "encrypt" else vigenere.decrypt(text, key)

        elif cipher_name == "xor":
            key = params.get("key")
            if not key:
                raise HTTPException(status_code=400, detail="XOR cipher requires 'key' parameter")
            result = xor.encrypt(text, key) if mode == "encrypt" else xor.decrypt(text, key)
        else:
            raise HTTPException(status_code=404, detail="Cipher not found")

        final_result = apply_output_options(result, request.options.special_chars, request.options.case)
        return CipherResponse(result=final_result)

    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/affine", response_model=CipherResponse)
async def affine_cipher(request: CipherRequest):
    return handle_cipher("affine", request)

@router.post("/atbash", response_model=CipherResponse)
async def atbash_cipher(request: CipherRequest):
    return handle_cipher("atbash", request)

@router.post("/baconian", response_model=CipherResponse)
async def baconian_cipher(request: CipherRequest):
    return handle_cipher("baconian", request)

@router.post("/caesar", response_model=CipherResponse)
async def caesar_cipher(request: CipherRequest):
    return handle_cipher("caesar", request)

@router.post("/playfair", response_model=CipherResponse)
async def playfair_cipher(request: CipherRequest):
    return handle_cipher("playfair", request)

@router.post("/polybius-square", response_model=CipherResponse)
async def polybius_square_cipher(request: CipherRequest):
    return handle_cipher("polybius_square", request)

@router.post("/rot13", response_model=CipherResponse)
async def rot13_cipher(request: CipherRequest):
    return handle_cipher("rot13", request)

@router.post("/vigenere", response_model=CipherResponse)
async def vigenere_cipher(request: CipherRequest):
    return handle_cipher("vigenere", request)

@router.post("/xor", response_model=CipherResponse)
async def xor_cipher(request: CipherRequest):
    return handle_cipher("xor", request)
