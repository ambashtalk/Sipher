from app.services.caesar import encrypt, decrypt

def test_caesar_encrypt():
    assert encrypt("Hello", 13) == "Uryyb"

def test_caesar_roundtrip():
    assert decrypt(encrypt("Hello World!", 7), 7) == "Hello World!"

def test_caesar_invalid_shift(client):
    res = client.post("/api/v1/caesar", json={"text": "hi", "mode": "encrypt", "params": {"shift": "invalid"}})
    assert res.status_code == 400

def test_caesar_empty_input(client):
    res = client.post("/api/v1/caesar", json={"text": "  ", "mode": "encrypt", "params": {"shift": 3}})
    assert res.status_code == 422
