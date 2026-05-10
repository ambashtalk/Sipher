from app.services.vigenere import encrypt, decrypt

def test_vigenere_encrypt():
    assert encrypt("Hello", "key") == "Rijvs"

def test_vigenere_roundtrip():
    assert decrypt(encrypt("Hello World!", "key"), "key") == "Hello World!"

def test_vigenere_missing_key(client):
    res = client.post("/api/v1/vigenere", json={"text": "hi", "mode": "encrypt", "params": {}})
    assert res.status_code == 400
