// JSON.stringify does not escape `<`. A title containing `</script>` breaks
// out of an inline JSON-LD block. Unicode-escape that character.
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
