import random
numberRandom = random.randint(1,100)

class Sorteo:
    def __init__(self, number):       
        self.number = number

    def is_winner(self) -> bool:
        n = self.number
        #Si es numero ganador retorno true
        #y si no retorna false
        if n == numberRandom:
            return True
        else:
            return False