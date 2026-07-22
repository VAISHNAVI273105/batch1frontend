l = [1,2,3.6789, "Hi", True]
l.append(3)
print(l)
print(l.index("Hi"))
l.pop()
print(l)

s=set()
print(type(s))
s.add(1)
s.add(1)
print(s)

d = {1:'A', 2:'B', 3:'C'}
print(d.values())
print(d.keys())
for k,v in d.items():#for traversing the dictionary
    print(k,v)

l1 = [1, 2, 3, 2, 4, 1, 2, 5]

for i in set(l1):
    print(i, ":", l1.count(i))

l2 = [1, 2, 3, 2, 4, 1, 2, 5]
from collections import Counter
freq = Counter(l2)
print(freq)

l2 = [1, 2, 3, 2, 4, 1, 2, 5]

new_l = [0, 0, 0, 0, 0, 0]

for i in l2:
    new_l[i] += 1

print(new_l)

S = set(l2)
for i in S:
    print(i,l2.count(i))

l3 = [1,2,3]
from itertools import permutations
p = permutations(l3)
for i in p:
    print(i)

from itertools import combinations
#c = combinations(l3, 1)
for i in range(1, len(l3)+1):
    for j in combinations(l3,i):
        print(j)
#print(list(c))

def function1(salary):
    print(salary)

function1(100000)

class Class1():
    def __init__(self, i):
        self.i = i

    def function1(self):
        print(self.i)
    def function2(self, j):
        print(j)

obj = Class1(1)
obj.function1()
obj.function2(4)

d = {"name": "Revathi",
     "age":19,
     "salary":100000}
import json
res = json.dumps(d)
print(res) #to know the type of the printed output type => print(type(d))

with open("users.json", "r") as file:
    data = json.load(file)
print(data)
print(type(data))