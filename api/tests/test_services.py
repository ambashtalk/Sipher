from app.services.atbash import encrypt as atbash_e, decrypt as atbash_d
from app.services.baconian import encrypt as baconian_e, decrypt as baconian_d
from app.services.rot13 import encrypt as rot13_e, decrypt as rot13_d
from app.services.polybius_square import encrypt as polybius_e, decrypt as polybius_d
from app.services.xor import encrypt as xor_e, decrypt as xor_d
from app.services.playfair import encrypt as playfair_e, decrypt as playfair_d

def test_atbash_service():
    assert atbash_d(atbash_e("Hello")) == "Hello"

def test_baconian_service():
    assert baconian_d(baconian_e("HELLO")) == "HELLO"

def test_rot13_service():
    assert rot13_d(rot13_e("Hello")) == "Hello"

def test_polybius_service():
    assert polybius_d(polybius_e("HELLO")) == "HELLO"

def test_xor_service():
    assert xor_d(xor_e("Hello", "key"), "key") == "Hello"

def test_playfair_service():
    # Playfair is tricky because of 'X' padding and 'I/J' substitution
    # but encrypt/decrypt should be somewhat consistent
    text = "HELLOMSG"
    enc = playfair_e(text, "KEY")
    dec = playfair_d(enc, "KEY")
    assert "HELXLOMSG" in dec or "HELLOMSG" in dec # Depending on X insertion
