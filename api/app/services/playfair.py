# api/app/services/playfair.py

def create_matrix(key):
    key = key.upper().replace('J', 'I')
    result = []
    for char in key:
        if char not in result and char.isalpha():
            result.append(char)

    for i in range(65, 91):
        char = chr(i)
        if char == 'J':
            continue
        if char not in result:
            result.append(char)

    matrix = [result[i:i+5] for i in range(0, 25, 5)]
    return matrix

def find_position(matrix, char):
    if char == 'J':
        char = 'I'
    for r, row in enumerate(matrix):
        for c, val in enumerate(row):
            if val == char:
                return r, c
    return None

def prepare_text(text, for_encryption=True):
    text = "".join(filter(str.isalpha, text.upper())).replace('J', 'I')
    if not for_encryption:
        return text

    prepared = ""
    i = 0
    while i < len(text):
        char1 = text[i]
        prepared += char1
        if i + 1 < len(text):
            char2 = text[i+1]
            if char1 == char2:
                prepared += 'X'
                i += 1
            else:
                prepared += char2
                i += 2
        else:
            prepared += 'X'
            i += 1
    return prepared

def encrypt(text, key=""):
    matrix = create_matrix(key)
    prepared_text = prepare_text(text, True)
    cipher = ""
    for i in range(0, len(prepared_text), 2):
        char1, char2 = prepared_text[i], prepared_text[i+1]
        r1, c1 = find_position(matrix, char1)
        r2, c2 = find_position(matrix, char2)

        if r1 == r2:
            cipher += matrix[r1][(c1 + 1) % 5]
            cipher += matrix[r2][(c2 + 1) % 5]
        elif c1 == c2:
            cipher += matrix[(r1 + 1) % 5][c1]
            cipher += matrix[(r2 + 1) % 5][c2]
        else:
            cipher += matrix[r1][c2]
            cipher += matrix[r2][c1]
    return cipher

def decrypt(text, key=""):
    matrix = create_matrix(key)
    prepared_text = prepare_text(text, False)
    plain = ""
    for i in range(0, len(prepared_text), 2):
        char1, char2 = prepared_text[i], prepared_text[i+1]
        r1, c1 = find_position(matrix, char1)
        r2, c2 = find_position(matrix, char2)

        if r1 == r2:
            plain += matrix[r1][(c1 - 1) % 5]
            plain += matrix[r2][(c2 - 1) % 5]
        elif c1 == c2:
            plain += matrix[(r1 - 1) % 5][c1]
            plain += matrix[(r2 - 1) % 5][c2]
        else:
            plain += matrix[r1][c2]
            plain += matrix[r2][c1]
    return plain
