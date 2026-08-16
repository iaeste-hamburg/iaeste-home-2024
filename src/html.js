import React from "react"
import PropTypes from "prop-types"
import QAPI from "../qapi"

if (typeof window !== "undefined") {
  window.QAPI = QAPI
} else {
  global.QAPI = QAPI
}

export default function HTML(props) {
  return (
    <html {...props.htmlAttributes}>
      <head>
        <meta charSet="utf-8" />

        <meta httpEquiv="x-ua-compatible" content="ie=edge" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />

        {/* Ahrefs site verification meta (added per request) */}
        <meta name="ahrefs-site-verification" content="502dfa34a121e7f053a2aa96829e8c8db1b3fb8154540f84ee2238aa3329ebb2" />

        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="Lx083Su5H8PO6wNWB4Yw2w"
          async
        ></script>

        {props.headComponents}
      </head>

      <body {...props.bodyAttributes}>
        {props.preBodyComponents}

        <div
          key="body"
          id="___gatsby"
          dangerouslySetInnerHTML={{
            __html: props.body,
          }}
        />

        {props.postBodyComponents}
      </body>
    </html>
  )
}
HTML.propTypes = {
  htmlAttributes: PropTypes.object,
  headComponents: PropTypes.array,
  bodyAttributes: PropTypes.object,
  preBodyComponents: PropTypes.array,
  body: PropTypes.string,
  postBodyComponents: PropTypes.array,
}
