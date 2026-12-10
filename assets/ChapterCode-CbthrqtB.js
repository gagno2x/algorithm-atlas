import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,o as n}from"./motion-2RkcJiwJ.js";import{t as r}from"./check-BtkZ0VVn.js";import{t as i}from"./createLucideIcon-DIUZrsSA.js";import{dt as a,lt as o,n as s}from"./dist-gixarUjS.js";var c={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};c.node;var l=i(c),u=e(n(),1),d=t();function f(e){let t=s.parser.parse(e),n=[],r=0;return a(t,o,(t,i,a)=>{t>r&&n.push(e.slice(r,t)),n.push((0,d.jsx)(`span`,{className:a,children:e.slice(t,i)},t)),r=i}),r<e.length&&n.push(e.slice(r)),n}function p({code:e,label:t,copyLabel:n,copiedLabel:i,footer:a}){let o=(0,u.useMemo)(()=>f(e),[e]),s=e.split(`
`).length,[c,p]=(0,u.useState)(!1);return(0,d.jsxs)(`figure`,{className:`glass-stack code-block relative overflow-hidden`,children:[(0,d.jsxs)(`figcaption`,{className:`flex items-center justify-between gap-3 border-b border-glacier/10 px-4 py-2.5`,children:[(0,d.jsx)(`span`,{className:`t-small text-mist`,children:t}),(0,d.jsx)(`button`,{type:`button`,className:`btn btn-icon size-9`,"aria-label":c?i:n,onClick:async()=>{try{await navigator.clipboard.writeText(e),p(!0),window.setTimeout(()=>p(!1),1600)}catch{}},children:c?(0,d.jsx)(r,{size:16}):(0,d.jsx)(l,{size:16,strokeWidth:1.75})})]}),(0,d.jsxs)(`div`,{className:`flex max-h-[460px] overflow-auto text-[0.82rem] leading-[1.7]`,children:[(0,d.jsx)(`pre`,{"aria-hidden":!0,className:`code-font shrink-0 py-4 pr-3 pl-4 text-right text-mist/45 select-none`,children:Array.from({length:s},(e,t)=>t+1).join(`
`)}),(0,d.jsx)(`pre`,{className:`code-font py-4 pr-5 text-glacier/90`,children:(0,d.jsx)(`code`,{children:o})})]}),a&&(0,d.jsx)(`div`,{className:`border-t border-glacier/10 px-4 py-2.5`,children:a})]})}var m={kidney:{complexity:`O(n · d²) to find cycles of length ≤ 3, then a small exact search`,code:`def blood_ok(donor, patient):
    return donor == "O" or patient == "AB" or donor == patient

def compatible(a, b):
    # donor of pair a -> patient of pair b: blood type, then the crossmatch
    return blood_ok(a.donor, b.patient) and a.tissue not in b.antibodies

def find_cycles(pairs, max_len=3):
    # edge i -> j: donor of pair i can give to the patient of pair j
    adj = {i: [j for j in range(len(pairs))
               if i != j and compatible(pairs[i], pairs[j])]
           for i in range(len(pairs))}
    cycles = []

    def walk(start, path):
        for nxt in adj[path[-1]]:
            if nxt == start and len(path) >= 2:
                cycles.append(path[:])          # closed a loop
            elif nxt > start and nxt not in path and len(path) < max_len:
                walk(start, path + [nxt])

    for i in adj:
        walk(i, [i])
    return cycles

def best_cycles(cycles):
    # choose disjoint cycles that cover the most patients
    best, best_score = [], 0
    def search(k, used, chosen, score):
        nonlocal best, best_score
        if score > best_score:
            best, best_score = chosen[:], score
        for i in range(k, len(cycles)):
            c = cycles[i]
            if used.isdisjoint(c):
                search(i + 1, used | set(c), chosen + [c], score + len(c))
    search(0, set(), [], 0)
    return best`},ambulance:{complexity:`O((V + E) log V) per Dijkstra run`,code:`import heapq

def dijkstra(grid_cost, w, h, stations):
    dist = [float("inf")] * (w * h)
    heap = []
    for s in stations:
        dist[s] = 0
        heapq.heappush(heap, (0, s))
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                      # already settled
        x, y = u % w, u // w
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h:
                v = ny * w + nx
                nd = d + grid_cost[v]
                if nd < dist[v]:
                    dist[v] = nd
                    heapq.heappush(heap, (nd, v))
    return dist

def place_stations(grid_cost, population, w, h, k):
    def mean_time(stations):
        dist = dijkstra(grid_cost, w, h, stations)
        total = sum(population)
        return sum(p * d for p, d in zip(population, dist)) / total
    chosen = []
    for _ in range(k):                    # greedy: add the best next station
        cells = [c for c in range(w * h) if c not in chosen]
        chosen.append(min(cells, key=lambda c: mean_time(chosen + [c])))
    return chosen`},cargo:{complexity:`O(n · C) time and memory`,code:`def knapsack(items, capacity):
    # items: list of (name, weight, value)
    n = len(items)
    best = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        name, weight, value = items[i - 1]
        for c in range(capacity + 1):
            best[i][c] = best[i - 1][c]                  # leave it
            if weight <= c:                              # or take it
                best[i][c] = max(best[i][c],
                                 best[i - 1][c - weight] + value)
    # walk back through the table to see what was taken
    chosen, c = [], capacity
    for i in range(n, 0, -1):
        if best[i][c] != best[i - 1][c]:
            chosen.append(items[i - 1][0])
            c -= items[i - 1][1]
    return best[n][capacity], chosen[::-1]`},vaccine:{complexity:`O(V · E²) for Edmonds–Karp`,code:`from collections import deque, defaultdict

def max_flow(edges, source, sink):
    cap = defaultdict(lambda: defaultdict(int))
    for u, v, c in edges:
        cap[u][v] += c
        cap[v][u] += 0                    # residual edge
    total = 0
    while True:
        parent = {source: None}
        queue = deque([source])
        while queue and sink not in parent:          # BFS
            u = queue.popleft()
            for v, c in cap[u].items():
                if c > 0 and v not in parent:
                    parent[v] = u
                    queue.append(v)
        if sink not in parent:
            return total                             # no route left
        # bottleneck of the route, then push that much
        amount, v = float("inf"), sink
        while parent[v] is not None:
            amount = min(amount, cap[parent[v]][v])
            v = parent[v]
        v = sink
        while parent[v] is not None:
            cap[parent[v]][v] -= amount
            cap[v][parent[v]] += amount
            v = parent[v]
        total += amount`},quake:{complexity:`O(n · k) per iteration`,code:`import random

def kmeans(points, k, iterations=20):
    centers = random.sample(points, k)
    for _ in range(iterations):
        # 1. every signal joins its nearest team
        groups = [[] for _ in range(k)]
        for (x, y) in points:
            i = min(range(k), key=lambda c: (x - centers[c][0]) ** 2
                                           + (y - centers[c][1]) ** 2)
            groups[i].append((x, y))
        # 2. every team moves to the centre of its signals
        new = [(sum(p[0] for p in g) / len(g), sum(p[1] for p in g) / len(g))
               if g else centers[i] for i, g in enumerate(groups)]
        if new == centers:
            break                                    # nobody moved
        centers = new
    return centers`},school:{complexity:`O(students × schools) proposals`,code:`def gale_shapley(student_prefs, school_prefs, seats):
    rank = {s: {st: i for i, st in enumerate(p)}
            for s, p in school_prefs.items()}
    held = {s: [] for s in school_prefs}
    next_choice = {st: 0 for st in student_prefs}
    free = list(student_prefs)
    while free:
        st = free.pop(0)
        prefs = student_prefs[st]
        if next_choice[st] == len(prefs):
            continue                                 # stays unmatched
        school = prefs[next_choice[st]]
        next_choice[st] += 1
        held[school].append(st)
        held[school].sort(key=lambda x: rank[school][x])
        if len(held[school]) > seats[school]:
            free.append(held[school].pop())          # bump the weakest
    return {st: s for s, sts in held.items() for st in sts}`}};function h({id:e,label:t,copyLabel:n,copiedLabel:r}){let i=m[e];return(0,d.jsx)(p,{code:i.code,label:t,copyLabel:n,copiedLabel:r,footer:(0,d.jsx)(`span`,{className:`t-small text-mist`,children:i.complexity})})}export{h as default};