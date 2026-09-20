# arm=genral — mi-chunked
1. n==0: islice(...,0,None,0) ValueError + consumes 2 items first — test :5557-5562 fails.
2. n<0: quadratic min_buffer drains arbitrary input before wrong-message ValueError — :5564-5568 fails; bool path.
3. DoS: n=-10^6 → min_buffer~1e12 → hang.
Restore guards. Only external users/tests affected.
