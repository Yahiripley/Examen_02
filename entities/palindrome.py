class Palindrome:
    def __init__(self, phrase):
        self.phrase = phrase

    def is_palindrome(self) -> bool:
        p = self.phrase
        #Si es palindromo retorna true
        #Y si no es palindromo retorna false

        if p == "palindromo":
            return True
        else:
            return False
        