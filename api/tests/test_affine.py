from app.services.affine import encrypt, decrypt

def test_affine_encrypt():
    assert encrypt("Hello", 7, 3) == "Afccx"

def test_affine_roundtrip():
    assert decrypt(encrypt("Hello World!", 7, 3), 7, 3) == "Hello World!"

def test_affine_invalid_a(client):
    res = client.post("/api/v1/affine", json={"text": "hi", "mode": "encrypt", "params": {"a": 2, "b": 3}})
    assert res.status_code == 400
    assert "coprime" in res.json()["detail"].lower()
