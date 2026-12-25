// JSON.stringify does not escape `<`, so a title containing `</script>` could
// break out of an inline JSON-LD block. Unicode-escape that character instead.
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
