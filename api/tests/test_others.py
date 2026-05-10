def test_atbash(client):
    res = client.post("/api/v1/atbash", json={"text": "Hello", "mode": "encrypt"})
    assert res.status_code == 200
    assert res.json()["result"] == "Svool"

def test_baconian(client):
    res = client.post("/api/v1/baconian", json={"text": "AB", "mode": "encrypt"})
    assert res.status_code == 200
    assert res.json()["result"] == "AAAAAAAAAB"

def test_rot13(client):
    res = client.post("/api/v1/rot13", json={"text": "Hello", "mode": "encrypt"})
    assert res.status_code == 200
    assert res.json()["result"] == "Uryyb"

def test_polybius(client):
    res = client.post("/api/v1/polybius-square", json={"text": "HI", "mode": "encrypt"})
    assert res.status_code == 200
    assert res.json()["result"] == "2324"

def test_xor(client):
    res = client.post("/api/v1/xor", json={"text": "A", "mode": "encrypt", "params": {"key": "B"}})
    assert res.status_code == 200
    assert res.json()["result"] == chr(ord("A") ^ ord("B"))

def test_playfair(client):
    res = client.post("/api/v1/playfair", json={"text": "HE", "mode": "encrypt", "params": {"key": "KEY"}})
    assert res.status_code == 200
    # K E Y A B
    # C D F G H
    # I L M N O
    # P Q R S T
    # U V W X Z
    # H is at (1, 4), E is at (0, 1) -> rect -> (1, 1), (0, 4) -> D, B
    assert res.json()["result"] == "DB"

def test_output_options(client):
    res = client.post("/api/v1/caesar", json={
        "text": "Hello World!",
        "mode": "encrypt",
        "params": {"shift": 0},
        "options": {"special_chars": "strip_all", "case": "upper"}
    })
    assert res.status_code == 200
    assert res.json()["result"] == "HELLOWORLD"
