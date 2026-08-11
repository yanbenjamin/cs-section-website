"""
make_friends.py
------------------
See the slides for an example data dictionary representing a social network, with several layers of nesting lol. To see this in action, you can try in the Terminal, for instance,

$ python3 
>>> from make_friends import * 
>>> data = {"network" : {} }
>>> add_person(data, "Ben")
>>> print(data)
{'network': {'Ben': {'friends': []}}}
>>> make_friends(data, "Ben", "Jerry", 5)
>>> print(data)
{'network': {'Ben': {'friends': [{'name': 'Jerry', 'years_friends': 5}]}, 'Jerry': {'friends': [{'name': 'Ben', 'years_friends': 5}]}}}
"""

# add person to network, with any empty friend list to start 
def add_person(data, person):
    data["network"][person] = {"friends": [] }

# add friend if not in list already, otherwise just update years :)
def add_person_to_friendlist(data, person, friend_to_add, num_years):
    person_friendlist = data["network"][person]["friends"]
    
    # loop through each friend_dict, each a dictionary with keys name, num_years
    for friend_dict in person_friendlist:
        if (friend_dict["name"] == friend_to_add):
            # friendship already exists, so just update number of years
            friend_dict["years_friends"] = num_years
            return

    # new friendship - add new dictionary entry to the friendlist
    person_friendlist.append({"name": friend_to_add, 
                            "years_friends": num_years})

# adds a friendship to the data dictionary between two people
def make_friends(data, person1, person2, num_years):
    # check if person1 is in the network - if not, add them 
    if (person1 not in data["network"]):
        add_person(data, person1)
        
    # check if person2 is in the network - if not, add them 
    if (person2 not in data["network"]):
        add_person(data, person2)

    # add person2 to person1's friendlist, or update friendship years
    add_person_to_friendlist(data, person1, person2, num_years)

    # add person1 to person2's friendlist, or update friendship years
    add_person_to_friendlist(data, person2, person1, num_years)
