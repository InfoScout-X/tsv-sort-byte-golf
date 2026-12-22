import f from"fs";let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,n=f.readdirSync(i)[0],k=s=>s.split`\t`[1].replace(/\d+/g,d=>d.padStart(99,0));f.writeFileSync(o+"/"+n.slice(0,-2)+"out",(""+f.readFileSync(i+"/"+n)).split`\n`.slice(0,-1).sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join`\n`+"\n")
// Design notes (byte golf): the whole program is one dense expression
// chain because every byte counts, so readability is traded away on
// purpose. The sort key is column index 1 (the second TSV field).
// Natural ordering is faked by padding every digit run to width 99,
// which turns numeric comparison into plain string comparison:
// "2" becomes 000...002 and "10" becomes 000...010, so lexicographic
// order matches numeric order without parsing numbers at all.
// padStart(99,0) passes a number where a string is expected; JS
// coerces it to "0", saving two quote bytes.
// Tagged templates (split`\t`, split`\n`) drop the parentheses and
// quotes a normal call would need, which is a classic golf trick.
// Edge cases and trade-offs: slice(0,-1) drops the empty tail after
// the final newline, and the output re-adds exactly one "\n", so a
// trailing newline is preserved rather than duplicated. The input
// file name is reused with its last two chars swapped for "out",
// which assumes the harness names inputs like "*.in" -> "*.out".
// The comparator returns -1 or a boolean; true coerces to 1 and
// false to 0, so equal keys report 0 and V8's stable sort keeps
// the original row order for ties. Recomputing k() inside the
// comparator is wasteful (O(n log n) key builds) but far shorter
// than decorating rows with cached keys, and input sizes here are
// small enough that the byte saving beats the runtime cost.
// Rows missing a second column would throw on undefined.replace;
// the task guarantees well-formed TSV, so no guard bytes are spent.