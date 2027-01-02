const PRINTS = (() => {
  'use strict';
  function renderDeSealLogo() {
    return `<svg class="brand-seal" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" role="img" aria-label="德字印">
      <title>德</title>
      <rect x="1" y="1" width="46" height="46" rx="7" fill="currentColor"/>
      <rect x="4.4" y="4.4" width="39.2" height="39.2" rx="4.1" fill="none" stroke="#fff4e0" stroke-width=".85" opacity=".56"/>
      <g fill="#fff4e0">

        <path d="M14.8 8.2q1.7.7 3.3 2.1l-1.3.6c-1.9 2.7-4.9 5-8.4 6.6l-.4-.6c3.2-2.8 5.4-5.7 6.8-8.7Z"/>
        <path d="M15.1 16.0q1.7.6 3.3 2.0l-1.3.7a32 32 0 0 1-3.1 4.4l1.2.5-.7.9.1 13.5q-.4 1-2.8 1.5l.2-13.7a26 26 0 0 1-4.1 3.2l-.5-.6c3.4-3.5 6-7.6 7.7-12.4Z"/>

        <path d="m27.3 7.6 3.7.8-1.1.9-.1 7.6H27.5l.1-6.6q0-1.8-.3-2.7Z"/>
        <path d="m18.9 12 15.9-.4 1.7-2 2.7 2.2-.5 1-19.3.5Z"/>
        <path fill-rule="evenodd" d="m19.4 15.3 3 1 11.9-.3 1.2-1.2 2.6 1.8-1.1 1-.3 6.3-2.5.7v-1l-12 .3v.7l-2.4.7-.1-7.4q0-1.6-.3-2.6Z
          m2.7 2.3.1 5 2.6-.1v-5Zm5-.1v5l2.6-.1.1-5Zm5-.2-.1 5.1 2.3-.1.2-5Z"/>
        <path d="m17.9 27.2 17.8-.5 1.9-2 2.7 2.3-.5.9-21.3.6Z"/>

        <path d="M20.3 31.5q.7 2.7-.4 4.6-.9 1.7-2.2 1.4c-.9-.3-1-1.4-.1-2.2a8.5 8.5 0 0 0 2.2-3.9Z"/>
        <path d="m22.5 30.4 3.2 1-.8.7-.1 3.1c0 1.2.5 1.5 2.2 1.5 2.2 0 4.1-.1 5-.4.8-.2 1.4-1.9 2.1-4.2l.6.1-.3 3.5c0 .6.2.9.8 1.3.7.5.3 1.2-.7 1.6-1.8.7-6.9 1-9.4.6-2-.3-2.7-1.2-2.6-3.3.1-2.1.2-4 0-5.5Z"/>
        <path d="M27.1 29.1c2 .5 4 1.6 4.3 3.1.2 1.1-.5 1.7-1.2 1.7s-1.2-.6-1.5-1.3c-.5-1.2-1.1-2.1-1.9-3Z"/>
        <path d="M35.6 29.7c2.5 1 4.5 2.6 4.8 4.2.1 1.2-.6 1.8-1.5 1.6-.7-.1-1-.8-1.3-1.5-.6-1.6-1.4-2.9-2.4-3.9Z"/>
      </g>
    </svg>`;
  }

  const stemEngravings = {
    '阏逢': [`M113 137C111 132 111 128 111 125C114 117 117 116 120 118C121 119 122 120 124 123C126 125 127 127 129 128C131 129 132 131 134 132C134 133 134 135 133 136C132 138 130 139 126 139C123 138 120 138 118 138C115 138 114 138 113 137Z
      M104 151C102 149 103 148 107 148C118 150 128 153 136 158C137 158 137 162 136 169C135 175 133 179 131 180C130 181 128 181 127 179C126 177 124 174 122 171C114 162 108 156 104 151Z
      M31 63C27 53 26 44 28 38C32 29 36 27 41 31C42 32 43 35 45 40C46 44 48 48 51 51C54 55 56 58 58 61C58 62 58 64 56 66C54 68 51 69 47 68C43 67 39 67 36 66C33 66 31 65 31 63Z
      M16 91C15 88 17 87 20 87C25 88 30 89 34 90C38 93 39 95 36 98C33 100 31 106 31 117C30 129 29 143 28 160C26 177 26 188 27 193C28 196 25 199 19 200C12 201 10 199 13 192C14 187 15 170 16 141C17 113 17 96 16 91Z
      M89 40C132 29 160 25 173 29C180 31 185 32 190 34C193 35 193 39 189 43C186 46 184 61 185 87C186 114 186 139 186 162C186 187 186 202 187 209C187 213 188 217 188 222C188 226 184 226 177 220C174 219 167 216 156 211C144 207 131 199 118 187C115 184 116 183 120 185C129 190 142 194 162 195C165 195 167 193 168 190C168 166 167 143 166 121C163 121 160 122 159 122C157 123 152 123 146 123C139 123 136 123 136 122C135 121 134 119 134 118C134 115 133 114 132 112C130 110 127 108 123 105C121 103 118 102 116 100C116 101 115 102 115 102C110 112 104 121 97 129C95 130 94 131 93 132C95 134 96 136 94 138C93 142 90 148 88 155C85 162 83 169 80 176C79 178 76 177 70 172C64 168 59 163 57 158C56 160 55 162 52 164C47 168 42 169 34 168C33 168 33 167 35 166C41 161 46 157 50 152C55 147 59 138 63 128C64 127 65 125 66 122C62 124 57 126 53 127C49 128 46 127 42 122C38 117 38 115 42 115C47 115 54 113 62 109C66 106 71 104 77 101C74 100 70 99 68 99C66 98 64 97 64 95C63 90 64 85 65 82C70 75 74 74 77 77C77 78 78 80 79 83C80 86 82 88 84 90C85 92 86 94 87 96C87 96 87 97 87 97C88 96 90 96 91 96C93 95 94 97 95 100C96 104 96 106 95 107C90 109 86 112 81 115C81 115 81 115 81 116C79 118 78 120 78 121C79 124 82 127 87 129C87 129 87 128 88 127C99 108 106 94 109 84C111 75 112 69 112 66C112 61 115 60 120 63C125 65 129 67 131 68C133 70 133 71 130 74C129 75 127 78 125 82C124 83 123 85 122 88C123 88 123 89 125 90C129 93 133 96 136 98C140 101 145 104 151 106C157 108 162 110 166 112C165 94 164 77 163 61C161 52 158 46 155 44C147 39 136 39 122 42C109 47 99 51 95 55C87 63 83 65 82 62C80 58 78 55 74 51C71 48 76 44 89 40Z
      M73 131C69 138 66 143 64 146C62 149 60 151 59 153C60 153 61 154 62 155C66 159 70 160 74 159C76 156 77 153 78 150C79 146 79 143 78 140C79 137 78 134 73 131Z`,
      `M295 74C307 53 317 38 324 30C327 25 331 20 334 16C337 11 340 10 343 13C345 16 348 18 351 20C354 22 354 23 353 24C350 26 348 28 347 31C347 32 349 32 354 31C357 30 366 33 378 41C381 46 381 49 377 49C374 49 366 56 354 70C355 72 357 73 359 74C368 81 376 85 382 88C390 92 399 95 411 98C422 102 430 106 436 110C438 112 438 113 435 114C431 115 419 116 401 115C383 115 374 113 374 108C375 100 369 94 357 89C352 87 347 84 343 82C327 99 311 111 293 118C284 121 278 122 273 121C268 120 270 118 279 114C303 103 321 91 333 76C331 75 330 75 330 74C323 69 317 67 313 68C312 68 312 68 312 68C306 74 302 77 300 78C292 82 291 80 295 74Z
      M351 45C351 39 346 38 338 41C335 42 332 46 326 52C328 56 331 59 337 61C338 62 340 63 342 63C347 55 350 49 351 45Z
      M248 91C241 81 239 73 240 66C243 56 247 52 252 56C254 57 256 60 259 64C261 68 264 71 268 74C271 76 274 79 277 82C278 83 278 85 276 88C275 91 271 93 266 93C261 93 257 93 254 93C251 94 248 93 248 91Z
      M257 175C248 161 243 147 243 134C243 131 242 129 241 127C240 125 241 123 243 123C245 122 247 121 248 121C249 120 251 121 254 123C256 125 259 127 265 130C270 132 270 136 266 140C259 147 259 154 264 162C269 169 272 175 274 179C276 181 277 184 278 186C278 187 278 187 279 188C282 188 287 188 291 189C300 189 314 193 336 201C336 201 337 201 337 201C337 197 337 189 337 176C336 172 336 169 336 166C315 168 299 171 288 175C286 177 283 174 280 169C277 163 278 161 286 163C300 159 316 155 336 151C335 147 335 143 335 140C326 141 317 143 309 145C307 146 305 145 304 140C303 136 304 134 307 134C317 131 326 130 335 128C335 124 335 121 335 118C335 118 335 117 335 117C327 118 320 120 314 121C312 122 310 120 309 116C308 112 309 110 312 109C320 108 327 106 335 105C334 101 334 98 334 97C332 93 335 91 343 92C351 93 355 95 353 99C352 100 352 101 352 102C355 102 359 101 363 100C366 100 367 102 367 106C367 111 366 113 365 113C359 113 355 114 351 115C350 117 350 121 351 125C357 124 363 124 368 123C372 122 373 124 373 128C373 133 372 135 370 135C364 136 356 137 350 138C350 141 350 145 350 149C356 148 363 147 369 147C378 146 383 145 385 144C387 144 388 145 389 147C390 150 391 152 394 153C395 154 396 157 396 162C396 168 394 170 391 168C378 164 365 163 350 164C350 169 350 172 350 177C349 192 349 200 350 201C350 202 350 204 350 205C363 209 374 211 383 211C405 212 426 216 447 223C450 224 450 226 446 228C433 236 414 239 389 239C383 239 378 236 374 229C370 222 361 218 345 217C339 217 331 214 321 210C311 205 299 203 283 203C257 202 240 204 233 210C229 213 226 210 223 200C219 191 220 187 225 189C229 191 238 191 251 189C254 189 257 188 261 188C262 187 262 186 263 185C264 183 262 180 257 175Z`],
    '柔兆': [`M92 25C107 20 119 17 127 17C134 18 141 22 146 27C151 33 154 36 154 37C153 38 151 39 147 40C142 41 136 44 129 49C125 51 121 53 118 54C119 54 119 57 119 61C122 60 125 60 129 59C141 56 152 57 164 64C169 67 174 73 180 80C187 91 188 96 182 95C177 95 171 95 166 96C160 97 153 97 145 96C138 95 134 95 131 93C128 92 129 91 134 89C150 85 159 81 160 74C160 71 155 68 146 68C138 69 130 71 123 73C123 73 123 74 123 74C123 82 123 89 123 94C123 100 123 105 123 109C123 113 122 118 122 125C122 127 121 128 118 127C115 126 112 124 107 122C96 119 88 115 84 109C83 109 83 109 83 108C73 118 60 126 46 132C43 133 41 133 39 132C36 132 37 130 41 127C58 115 73 103 87 89C90 86 93 83 96 80C92 81 89 82 86 83C69 88 57 94 53 97C49 100 45 99 41 92C37 86 37 83 41 83C42 84 49 82 62 79C75 75 87 72 98 68C99 67 101 67 103 66C97 59 93 53 90 49C88 47 89 46 93 46C99 47 105 49 110 51C121 44 127 38 125 32C124 28 116 30 99 35C83 41 73 46 71 50C69 53 66 51 63 43C59 36 59 33 63 33C66 34 75 32 92 25Z
      M107 87C102 90 95 96 87 105C85 106 84 106 84 107C84 107 85 107 87 108C98 110 104 110 106 108C108 107 108 101 108 91C107 89 107 88 107 87Z
      M203 161C180 156 152 155 121 159C121 159 121 160 121 160C120 175 121 195 123 220C123 229 123 235 123 238C123 241 120 241 116 239C99 231 85 220 73 207C67 201 67 200 73 202C85 211 95 214 104 213C105 212 105 208 105 200C105 193 104 181 104 164C104 163 104 162 104 161C96 162 88 163 82 164C68 181 59 196 55 209C54 216 52 219 48 217C44 215 40 211 37 205C32 199 31 196 33 195C34 195 35 195 37 194C46 185 56 176 70 166C52 170 38 174 27 178C24 179 21 177 17 170C12 162 14 160 23 162C46 157 73 151 104 145C103 139 103 135 103 132C102 127 106 126 115 128C124 131 127 133 124 136C123 137 122 139 122 142C138 140 153 138 169 137C184 136 194 135 197 134C198 133 200 134 201 137C202 140 204 143 206 144C209 145 210 149 210 155C209 162 207 164 203 161Z
      M148 171C146 168 147 167 152 167C168 173 181 180 193 188C194 189 194 193 191 202C189 211 186 216 183 216C180 217 178 216 177 214C176 211 174 208 172 203C162 189 154 179 148 171Z`,
      `M262 117C255 109 251 102 251 96C251 86 254 83 259 85C261 86 263 88 266 91C269 95 272 97 276 99C279 101 282 103 285 105C286 106 286 107 285 110C284 113 281 114 277 115C273 116 270 117 267 117C265 118 263 118 262 117Z
      M426 128C437 150 444 177 446 210C446 212 446 214 447 216C448 219 444 220 435 220C414 222 398 223 387 223C376 223 370 224 367 224C364 225 359 221 352 214C344 205 340 199 338 193C333 185 332 169 332 143C331 118 332 95 334 75C335 54 337 36 337 20C336 16 338 15 344 17C349 20 353 21 356 21C360 22 360 24 357 27C352 36 349 54 348 82C347 87 346 92 346 97C358 86 370 74 384 59C385 57 388 57 391 60C394 64 396 66 398 69C399 71 398 73 395 75C389 78 383 84 375 89C369 96 362 100 356 104C352 106 349 107 346 108C346 113 345 118 345 123C363 126 378 130 392 136C394 137 395 141 395 151C394 160 393 166 390 167C387 169 385 169 384 166C382 164 379 161 376 157C363 148 353 139 345 133C345 141 345 150 345 157C345 180 351 193 362 197C369 201 379 203 392 202C404 201 412 200 417 197C422 194 425 185 427 170C428 155 427 141 423 128C422 123 423 123 426 128Z
      M259 148C267 141 279 133 294 124C294 121 295 118 295 114C296 85 296 64 296 51C296 47 300 47 308 49C316 50 318 53 315 57C313 58 312 73 311 101C309 130 306 151 300 165C293 179 290 189 290 194C290 199 289 203 287 204C273 214 260 220 248 222C244 223 243 221 247 216C267 200 277 188 280 181C286 169 290 154 293 136C289 140 286 145 281 149C270 158 262 167 256 174C255 179 252 180 249 176C245 172 242 170 239 167C236 164 235 163 237 162C241 161 248 156 259 148Z`],
    '上章': [`M100 161C100 144 100 122 101 94C101 66 101 49 99 45C96 35 99 32 111 36C123 39 128 42 125 47C123 49 121 67 120 98C127 100 139 99 159 92C163 90 166 92 167 99C168 105 167 108 163 109C137 117 123 123 120 124C119 154 119 173 121 181C121 181 122 181 124 181C142 179 159 178 175 178C192 178 201 177 204 176C206 175 208 177 209 180C210 184 212 187 215 188C217 189 217 194 217 200C216 208 214 210 210 207C185 200 154 198 120 200C79 202 48 207 26 214C23 215 19 212 15 203C10 195 13 192 23 195C45 191 71 187 100 184C100 178 100 171 100 161Z`,
      `M332 28C332 23 332 20 334 17C340 6 345 4 351 10C352 11 353 12 355 15C356 18 358 20 361 22C363 24 364 26 366 28C367 29 366 31 364 34C361 37 357 37 352 35C346 34 342 33 338 32C335 32 333 30 332 28Z
      M293 46C322 46 354 42 389 32C393 31 397 34 401 42C405 50 404 53 398 51C392 49 383 49 371 53C369 53 366 54 364 54C364 56 365 57 367 58C370 59 373 60 376 63C380 65 381 67 378 69C377 71 376 72 375 74C374 75 372 77 371 78C370 79 370 79 370 79C383 77 396 76 409 76C426 75 436 74 439 72C440 72 441 73 443 76C444 79 445 81 448 82C449 83 450 86 450 92C449 98 448 100 445 98C418 92 387 91 352 95C310 100 278 107 256 115C254 116 250 113 247 106C243 100 245 98 254 100C280 94 312 88 349 82C351 80 352 79 353 77C356 74 357 72 358 70C358 65 356 62 352 62C346 62 342 63 340 65C333 73 328 78 325 81C323 84 321 84 318 82C314 80 313 77 316 73C319 67 321 63 323 60C310 61 302 63 298 65C295 68 292 65 291 57C290 50 290 46 293 46Z
      M324 136C323 132 324 130 327 129C339 127 349 125 357 124C360 123 362 125 362 129C362 134 361 136 360 136C349 137 338 139 329 141C327 142 325 140 324 136Z
      M419 191C402 186 380 185 356 187C356 188 356 189 356 190C355 197 354 209 353 227C353 234 354 238 355 240C356 242 355 244 352 244C347 245 343 245 339 244C336 244 336 243 338 241C340 239 341 235 341 230C340 213 339 199 339 189C317 191 299 194 286 199C283 200 280 197 277 191C273 184 275 182 284 184C299 181 318 178 339 175C338 171 338 168 338 167C338 165 338 163 337 162C334 162 330 163 326 164C322 164 320 165 319 166C318 167 317 166 315 162C305 149 299 135 297 120C296 115 297 113 299 113C301 113 304 113 308 112C316 110 327 108 342 106C362 102 374 101 379 102C394 105 403 110 407 117C407 119 406 121 402 124C398 126 392 138 382 159C381 161 380 162 378 162C377 163 374 162 370 159C367 159 363 159 358 160C357 161 357 162 358 162C357 166 357 169 357 172C370 171 382 170 394 170C405 170 413 169 415 168C416 168 417 169 418 171C419 174 420 176 423 177C424 178 425 181 425 186C424 191 422 193 419 191Z
      M340 117C329 118 321 120 316 123C314 125 314 130 317 138C319 145 321 150 323 151C324 152 331 151 346 149C359 147 367 145 368 143C370 140 372 136 375 128C377 121 377 117 376 116C373 113 368 112 362 113C355 115 348 116 340 117Z`],
    '玄黓': [`M103 60C98 50 96 41 98 33C101 23 106 21 111 25C113 26 115 29 117 33C119 38 121 42 125 45C128 49 130 52 133 54C134 56 133 58 132 61C130 64 126 65 121 64C116 64 112 63 109 63C106 63 104 62 103 60Z
      M135 204C111 206 93 210 79 213C66 217 56 220 50 222C47 224 44 220 40 210C35 201 35 196 39 197C42 197 47 197 53 195C56 195 60 193 65 188C80 174 93 161 104 150C99 150 93 151 88 152C76 155 69 157 67 158C59 162 55 163 54 159C53 155 51 151 49 147C46 142 46 140 49 140C52 140 55 140 58 139C59 139 59 139 61 139C66 135 74 127 84 114C91 105 96 98 99 93C67 97 42 102 24 108C21 110 17 107 12 98C8 90 10 87 21 90C49 84 82 79 121 73C139 71 157 70 173 69C189 68 199 68 202 66C204 66 205 67 206 70C207 73 209 75 212 77C214 78 214 82 214 88C214 95 212 97 208 94C184 88 157 87 125 90C121 93 118 96 114 101C108 109 101 118 95 125C92 129 90 132 89 135C97 134 107 133 121 131C130 121 136 113 141 106C141 104 145 106 153 113C161 120 162 125 158 126C147 131 132 142 114 160C95 178 85 189 85 193C85 194 89 194 96 192C102 190 112 187 127 183C128 183 130 181 135 176C139 171 146 169 155 170C163 171 170 175 176 183C181 190 183 200 184 211C184 219 182 223 178 223C168 221 159 215 150 207C143 203 143 201 149 201C160 199 167 195 168 191C168 185 165 181 161 179C156 178 152 177 149 178C141 180 137 185 137 192C136 200 135 203 135 204Z`,
      `M239 203C244 197 250 190 257 182C258 181 259 181 260 181C260 181 260 182 260 183C258 195 257 204 258 211C259 216 258 219 255 219C251 218 246 216 242 213C236 209 234 207 236 206C237 205 238 204 239 203Z
      M319 164C318 162 319 161 322 161C331 166 339 171 345 176C345 177 345 180 343 184C341 190 339 192 338 193C336 193 334 193 334 191C333 190 332 187 331 184C327 176 322 169 319 164Z
      M329 148C313 155 298 160 284 164C269 167 260 170 255 172C252 174 249 173 247 168C245 164 244 161 245 160C245 159 246 158 249 158C259 156 269 154 280 151C281 150 281 149 283 147C283 146 284 142 284 135C274 138 268 139 267 140C264 143 260 141 257 136C255 129 255 127 261 127C262 127 270 126 285 122C285 118 285 114 286 109C283 110 279 111 276 112C272 112 269 113 268 114C267 116 266 114 264 109C253 92 247 74 247 55C246 51 247 48 249 48C252 48 254 48 258 47C265 45 275 43 289 40C308 36 319 34 324 35C336 37 344 41 348 46C349 49 347 51 344 54C341 58 336 73 329 99C329 101 329 103 328 103C327 104 324 104 319 104C315 104 309 105 300 106C299 111 299 115 299 119C304 118 308 117 314 116C325 112 331 112 331 116C330 120 330 124 330 126C331 128 327 129 318 128C311 129 305 130 300 131C300 137 300 141 301 142C301 144 302 145 302 145C318 141 329 138 333 138C335 138 336 139 335 142C334 145 332 147 329 148Z
      M270 77C275 74 280 71 286 68C285 62 284 57 284 54C276 55 270 57 266 59C264 62 263 68 265 77C265 77 266 77 266 77C268 77 269 77 270 77Z
      M286 74C284 77 281 80 279 84C278 84 278 85 278 86C277 88 277 88 276 87C274 87 271 85 268 82C266 81 266 80 266 79C266 79 266 80 266 80C268 90 270 97 273 99C273 99 277 98 287 96C286 96 286 96 287 95C287 87 286 80 286 74Z
      M314 71C310 73 306 75 300 78C300 83 300 88 300 93C310 91 316 88 317 86C319 83 321 76 322 67C322 67 322 67 322 67C321 67 318 68 314 71Z
      M304 69C307 65 310 63 312 60C313 57 314 57 316 59C318 61 320 63 321 64C321 64 322 65 322 65C323 57 323 52 322 51C319 48 314 48 309 49C307 50 305 50 302 50C301 53 301 55 301 57C300 60 300 65 300 73C301 72 303 70 304 69Z
      M301 191C298 185 297 179 298 175C300 169 303 168 306 170C306 171 307 173 309 176C309 179 311 181 313 183C314 185 316 187 317 189C318 190 317 191 316 192C315 194 313 194 311 194C308 193 306 193 304 193C302 193 301 193 301 191Z
      M273 198C271 190 271 184 273 179C276 174 279 173 282 176C282 177 283 179 284 182C284 186 285 189 287 191C288 194 289 196 290 199C290 200 290 201 289 202C287 203 285 203 283 202C280 201 277 201 276 200C274 200 273 199 273 198Z
      M403 200C390 181 380 157 373 127C373 126 372 124 372 123C368 122 363 124 357 129C354 132 352 131 350 127C348 123 345 120 343 116C340 113 341 111 348 110C355 107 362 104 368 101C365 83 363 66 363 52C363 32 362 20 361 16C358 9 361 8 371 12C380 17 383 21 380 24C376 30 376 51 381 87C381 89 381 92 382 94C383 93 384 93 385 92C395 85 403 81 409 78C412 77 415 79 417 84C419 89 418 93 416 94C406 101 398 108 390 114C388 115 386 116 385 117C390 140 395 159 403 175C413 197 422 209 429 209C432 209 435 203 438 189C441 175 442 160 439 145C439 142 439 141 442 144C446 157 449 170 451 183C452 196 452 206 451 213C450 219 449 225 449 231C451 237 449 239 444 236C430 231 416 219 403 200Z
      M400 39C404 35 407 36 409 42C410 48 416 53 426 59C431 63 433 66 431 70C428 74 426 75 425 75C416 73 409 72 405 72C401 72 398 67 396 58C394 49 395 42 400 39Z`],
  };

  function makeWaterStains(canvas) {
    const unit = 36, height = 40, rows = 16;
    canvas.width = 10 * unit; canvas.height = rows * height;
    const pen = canvas.getContext('2d');
    if (!pen) return false;
    const image = pen.createImageData(canvas.width,canvas.height), pixels = image.data, stride = image.width;
    let seed = 15383;
    const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
    const grain = Float32Array.from({length:65536}, () => rand() - .5);
    const mix = (a,b,t) => a + t*(b-a);
    function noise(x,y) {
      const a = Math.floor(x), b = Math.floor(y), i = (b*256 + a) & 65535;
      return mix(mix(grain[i],grain[(i+1)&65535],x-a),
        mix(grain[(i+256)&65535],grain[(i+257)&65535],x-a),y-b);
    }
    for (let size=1; size<=4; size++) for (let row=0; row<rows; row++) {
      const x0 = unit * size*(size-1)/2, y0 = row*height;
      const width = size*unit, angle = (rand()-.5)*.27, depth = .27+rand()*.18;
      const load = .38+rand()*.51, warmth = rand()*20, lean = rand()-.5;

      const pools = Array.from({length:size*2}, (_,k) => ({
        x:(k+.42+rand()*.19)/2, y:.5+angle*((k+.5)/(size*2)-.5)+(rand()-.5)*.21,
        w:.205+rand()*.23, h:depth*(.6+rand()*.55)
      }));
      for (let v=0;v<height;v++) for (let u=0;u<width;u++) {
        const x=(u+.5)/unit, y=(v+.5)/height, a=x0+u, b=y0+v;
        let d=5;
        for (const pool of pools) {
          const dy=y-pool.y, dx=x-pool.x+lean*dy;
          d=Math.min(d, dx*dx/(pool.w*pool.w)+dy*dy/(pool.h*pool.h));
        }
        const pulp=noise(a*.12,b*.12), fibre=noise(a*.34,b*.81), fleck=rand()-.5;

        const edge=Math.sqrt(d)+.57*pulp+.29*noise(a*.32,b*.29)+.21*fibre+.13*fleck;
        const rim=Math.max(0,1-Math.abs(edge-.94)*6);
        const wash=Math.max(0,Math.min(1,(1.44-edge)*1.82));
        const ink=Math.max(0,Math.min(1,(.93-edge)*5));
        let opacity=wash*.28 + rim*.54 + ink*(.46+.38*pulp+.18*fibre+.11*fleck);
        if (edge>1.13 && fleck>.482) opacity+=.38;
        const side=Math.min(u,width-1-u)/unit, cap=Math.min(v,height-1-v)/height;
        const fringe=Math.max(0,Math.min(1,side*6.7,cap*9,
          (side-.23*Math.abs(y-.5)-pulp*.19-fibre*.09)*9, (cap+pulp*.16)*10));
        const tint=warmth + 32*pulp + 26*fibre + 16*fleck - rim*14;
        const offset=(b*stride+a)*4;
        pixels[offset]=133+tint-52*ink;
        pixels[offset+1]=75+tint*.72-30*ink;
        pixels[offset+2]=25+tint*.45;
        pixels[offset+3]=255*opacity*fringe*load;
      }
    }
    pen.putImageData(image,0,0);
    return true;
  }

  function renderStemSealSvg(name, visible = [true,true]) {
    const ink = (stemEngravings[name] || []).filter((_,i) => visible[i]).join(' ');
    return `<svg class="stem-imprint" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 246" aria-hidden="true" focusable="false">
      ${ink ? `<path fill="currentColor" d="${ink}"/>` : ''}
    </svg>`;
  }

  function renderMetaQuestionSvg() {
    return `<svg class="meta-question" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 60" aria-hidden="true" focusable="false">
      <g fill="currentColor">

        <path d="M26.3 3.5C30.7 4.4 33.7 6.5 33.1 9.3 32.8 10.8 31.4 12.3 30.3 12.8 29.8 9.2 28.5 6.5 26.3 3.5Z
          M9 11.4C10.3 14.5 10.4 19.1 8.3 22 6.6 24.5 3.8 25.1 3.2 22.6 2.8 20.9 4.3 19.3 5.8 17.5 7.5 15.6 8.5 13.7 9 11.4Z
          M9 15.2C20.2 14.9 35.4 13.5 45.6 12L48.8 9.7 54 14.1 51.9 15.9C49.2 16.7 46.1 18.8 42.7 22L41.9 21.5 45.4 14.8C34.7 15.3 20.1 16.6 9.7 18.1Z
          M25.5 19.8 31.5 22.1 29.1 24.1 21.6 36.2C30 38 40.4 41.5 46.2 46.3 48.3 48 48.4 50.6 46.7 52.8 40.7 47.1 29.9 40.5 17.1 37.8 19.6 33.9 24.6 25.6 25.5 19.8Z
          M36.7 29.3 42.6 31 40.2 33.5C35 44.6 22 51.5 4.4 54.3L4.2 53.4C19.5 49.1 32 41.2 36.7 29.3Z
          M4.2 29.7C16.7 29.8 35.2 28.5 44.6 27.6L48.9 24.1 54.2 28.1 52.9 29.4C36.5 29.6 21.1 30.9 6.6 32.5Z"/>
      </g>
    </svg>`;
  }

  function renderTitleOrbSvg() {
    const clasps = [0, 90, 180, 270].map(angle => `<g transform="rotate(${angle} 18 18)">
      <path d="M13.8 5.7c.1-1.6 1.8-2.1 2.6-1.2L18 2l1.6 2.5c.8-.9 2.5-.4 2.6 1.2"/>
      <path d="m18 4.6 1.2 1.9L18 8.2l-1.2-1.7Z" fill="currentColor" stroke="none"/>
    </g>`).join('');
    return `<svg class="title-orb" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <circle cx="18" cy="18" r="12.6" stroke-width="1.65"/>
      <circle cx="18" cy="18" r="9.75" stroke-width=".85"/>
      <circle cx="18" cy="18" r="11.1" stroke-width=".5" stroke-dasharray=".7 2.2" opacity=".72"/>
      <g stroke-width=".95">${clasps}</g>
    </svg>`;
  }

  function renderWorldToggleSvg(isNight) {
    const marks = [0, 90, 180, 270].map(angle => `<g transform="rotate(${angle} 24 24)">
      <path d="m21.2 5.6 2.8 1.7 2.8-1.7M24 2.8v2.4"/><circle cx="24" cy="8.8" r=".75" fill="currentColor" stroke="none"/>
    </g>`).join('');
    const crescent = `<path d="M24.6 12.8a11.5 11.5 0 1 0 10 16.9 10.7 10.7 0 0 1-10-16.9Z" fill="#efe4b9"/>
      <path d="M17.4 17.8a9.6 9.6 0 0 0 12.4 13.8" fill="none" stroke="#aec8a4" stroke-width=".9"/>
      <path d="m26.4 20.7 3.5-5.4 3.4 2.6-1.1 5.7" fill="none" stroke="#e3ce9a" stroke-width=".65"/>
      <g fill="#fff3c9"><circle cx="26.4" cy="20.7" r=".9"/><circle cx="33.3" cy="17.9" r="1"/><circle cx="32.2" cy="23.6" r=".9"/><path d="m29.9 12.9.65 1.75 1.75.65-1.75.65-.65 1.75-.65-1.75-1.75-.65 1.75-.65Z"/></g>`;
    const flame = `<g fill="none" stroke="#efd9a8" stroke-linecap="round" stroke-width="1">
        <path d="M11.7 23.4a12.3 12.3 0 0 1 7.7-10.9m8.8.2a12.2 12.2 0 0 1 8.1 10.7"/>
        <path d="M12.6 26.2h2.8m17.2 0h2.8M14.7 16.1l-1.1-1.5m19.8 1.5 1.1-1.5"/></g>
      <path d="M24.8 11.8c1.4 4.8-2.1 6.4-.7 9.6 1.7-.9 2.6-2.6 2.7-4.7 4.7 3.8 5.7 7.6 3.8 11.3-1.2 2.6-3.8 4.1-6.8 4.1-4.2 0-7.3-2.4-7.3-6.1 0-2.9 1.3-4.5 3.5-6.8-.3 2 .1 3.3 1.2 3.8-.9-5.3 3-6.7 3.6-11.2Z" fill="#fff0c5"/>
      <path d="M23.8 24.6c.5 2.2 2.4 2.7 2 5.1-.6 3-4.6 2.1-4.4-.4.1-1.7 1.5-2.7 2.4-4.7Z" fill="#b44b32"/>
      <path d="M18.3 33.4q5.7 2.7 11.4 0" stroke="#f5dba1" stroke-width=".8" fill="none"/>`;
    return `<svg class="world-medallion" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22.5" fill="${isNight ? '#234c4d' : '#893e30'}" stroke="${isNight ? '#a8bbaa' : '#cfac82'}"/>
      <circle cx="24" cy="24" r="20.5" fill="none" stroke="#e7cf95" stroke-width=".8"/>
      <circle cx="24" cy="24" r="16.8" fill="${isNight ? '#193e46' : '#a64e36'}" stroke="#ddcda2" stroke-width=".7"/>
      <circle cx="24" cy="24" r="18.6" fill="none" stroke="#d9cc9f" stroke-dasharray=".7 2.6" stroke-width=".8"/>
      <g fill="none" color="#f4dca8" stroke="currentColor" stroke-width=".9" stroke-linecap="round">${marks}</g>
      ${isNight ? crescent : flame}
    </svg>`;
  }
  const skyBearings = [
    ['南','離','☲','101'], ['西南','坤','☷','000'], ['西','兌','☱','011'], ['西北','乾','☰','111'],
    ['北','坎','☵','010'], ['東北','艮','☶','100'], ['東','震','☳','001'], ['東南','巽','☴','110']
  ];
  function skyOrientation(direction) {
    const index = direction === '北' ? 4 : direction === '東' ? 6 : 0;
    const [bearing, trigram, glyph] = skyBearings[index];
    return {angle: (360 - index * 45) % 360,
      label: `后天八卦，上方为${bearing}，${trigram}卦 ${glyph}`};
  }

  function bearingTransform(angle, registerAngle) {
    return `rotate(${-angle - registerAngle} 0 -64)`;
  }
  function orientSkyDial(dial, direction) {
    if (!dial) return;
    const {angle, label} = skyOrientation(direction);
    dial.setAttribute('aria-label', label);
    dial.closest('#scrollScene')?.setAttribute('aria-label', label);
    dial.querySelector('title').textContent = label;
    dial.querySelector('.dial-assembly').setAttribute('transform', `rotate(${angle})`);
    dial.querySelectorAll('.dial-bearing').forEach((group, index) => {
      group.setAttribute('transform', bearingTransform(angle, index * 90));
    });
  }
  function renderSkyDialSvg(direction = '南') {
    const {angle, label} = skyOrientation(direction);
    const ticks = Array.from({length: 48}, (_, i) =>
      `<path transform="rotate(${i * 7.5})" d="M0 -54v${i % 6 === 0 ? 6 : i % 2 === 0 ? 3.5 : 2}"/>`).join('');
    const registers = skyBearings.map(([bearing, name, glyph, pattern], i) => {
      const bars = [...pattern].map((bit, line) =>
        `<path transform="translate(0 ${-40 + line * 3.5})" d="${bit === '1' ? 'M-7 0H7' : 'M-7 0h5M2 0h5'}"/>`).join('');
      return `<g transform="rotate(${45 * i})">
        ${i % 2 === 0 ? `<g class="dial-bearing" data-direction="${bearing}" transform="${bearingTransform(angle, 45 * i)}">
          <text x="0" y="-64" font-size="11" font-weight="500" dominant-baseline="central" text-anchor="middle" fill="currentColor" stroke="none">${bearing}</text>
          ${bearing === '北' || bearing === '東' ? '<path class="dial-underline" d="M-5.4 -56.8H5.4" stroke="currentColor" stroke-opacity=".52" stroke-width=".8" stroke-linecap="round"/>' : ''}
        </g>` : ''}
        <g class="dial-trigram" data-name="${name}" data-glyph="${glyph}" stroke-width="1.65"><title>${bearing} ${name} ${glyph}</title>${bars}</g>
      </g>`;
    }).join('');
    return `<g class="sky-dial" transform="translate(159 92)" fill="none" stroke="currentColor" aria-label="${label}">
      <title id="skyDialTitle">${label}</title>
      <g class="dial-assembly" transform="rotate(${angle})">
        <circle r="55" stroke-width="1"/><circle r="47" stroke-width=".85"/><circle r="28" stroke-width=".65"/>
        <path d="m0-46 32.5 13.5L46 0 32.5 32.5 0 46-32.5 32.5-46 0-32.5-32.5Z" stroke-width=".65"/>
        <g stroke-width=".65">${ticks}</g>${registers}
        <path d="m0-24 4 20 20 4-20 4-4 20-4-20-20-4 20-4Z" stroke-width=".8"/>
      </g>
    </g>`;
  }

  function renderScrollSceneSvg() {
    const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
    const point = n => +n.toFixed(2);
    const stars = repeat(42, i => `<circle cx="${14+(i*97+i*i*11)%607}" cy="${5+(i*27+i*i*7)%106}" r="${i%5 === 0 ? 1.15 : .66}" opacity="${point(.35+i%4*.16)}"/>`);
    const dipper = [[377,40],[400,31],[423,33],[444,24],[466,28],[475,12],[452,9]];

    function roof(y, ridge, span, height) {
      const count = Math.round(span / 4);
      const ribs = repeat(count * 2 + 1, i => {
        const u = (i - count) / count, a = Math.abs(u);
        const x = point(u * (span - 6)), top = point(u * (ridge + 2));
        const end = point(height - 3.2 * a ** 2 - 2.6 * a ** 7);
        return `M${top} 1Q${point(top*.66+x*.34)} ${point(end*.7)} ${x} ${end}`;
      });
      const crown = `M-${span} ${height-10}Q-${span-20} ${height+1} -${ridge} 0H${ridge}Q${span-20} ${height+1} ${span} ${height-10}`;
      const hem = `M-${span} ${height-10}C-${span-7} ${height-1} -${span-14} ${height} 0 ${height}S${span-7} ${height-1} ${span} ${height-10}`;
      const ends = [1,-1].map(dir => `<g transform="scale(${dir} 1)">
        <path d="M${ridge-3} 0q6 0 8-4l-1 4 2 2-6-1" fill="var(--roof-face)" stroke="var(--roof-glint)" stroke-width=".85"/>
        <path d="M${span-16} ${height-7}l3-2 1 2 2-2 1 2 3-4 1 3q4-1 6-5l-1 5-5 3" fill="var(--roof-face)" stroke="var(--roof-glint)" stroke-width=".65"/>
      </g>`).join('');
      return `<g transform="translate(466 ${y})" fill="none">
        <path d="${crown}l-7 10q-12 4 -${span-7} 4t-${span-7}-4Z" fill="var(--gate-shadow)" stroke="var(--gate-shadow)"/>
        <path d="${crown}C${span-7} ${height-1} ${span-14} ${height} 0 ${height}S-${span-7} ${height-1} -${span} ${height-10}Z" fill="url(#glazedTiles)"/>
        <path d="${ribs}" stroke="var(--gate-shadow)" stroke-width="1.3" opacity=".6"/>
        <path d="${ribs}" transform="translate(-.6 -.45)" stroke="var(--roof-glint)" stroke-width=".6" opacity=".67"/>
        <path d="${crown}" stroke="var(--roof-glint)" stroke-width="1.5"/>
        <path d="${hem}" stroke="var(--roof-glint)" stroke-width="1"/>
        <path d="${hem}" transform="translate(0 2)" stroke="var(--gate-trim)" stroke-width="1.2" stroke-dasharray=".4 3.5" opacity=".74"/>
        ${ends}
      </g>`;
    }
    const bays = (y,count,step) => `<g transform="translate(466 ${y})">
      <rect x="-${count*step/2+2}" width="${count*step+4}" height="17" fill="var(--gate-wood)"/>
      ${repeat(count, i => `<use href="#windowBay" x="${(i-count/2)*step}"/>`)}
      <path d="M-${count*step/2} 15h${count*step}" stroke="var(--gate-trim)" stroke-width="1.3"/>
    </g>`;
    const lanterns = [[366,96],[364,121],[385,124],[547,124],[568,121],[566,96]]
      .map(([x,y]) => `<use href="#eaveLantern" x="${x}" y="${y}" class="eave-lantern"/>`).join('');
    const piers = repeat(8, i => `M${i*48-18} 201v-9a18 18 0 0 1 36 0v9Z`);
    const arches = repeat(8, i => `<use href="#stoneArch" x="${i*48}" y="192"/>`);
    const pines = [[308,165,.48],[316,165,.73],[330,165,.53],[343,164,1.06],[355,165,.74],[598,169,.58],[605,169,.86],[620,168,1.14],[633,168,.69],[641,168,.94]];

    return `<svg class="scroll-landscape" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 214" preserveAspectRatio="xMaxYMax meet" aria-labelledby="skyDialTitle">
      <defs>
        <linearGradient id="hillMist" x2="0" y2="1"><stop stop-color="var(--ridge-far)"/><stop offset=".72" stop-color="var(--horizon)"/></linearGradient>
        <linearGradient id="slopeInk" x2=".08" y2="1"><stop stop-color="var(--ridge-near)"/><stop offset=".68" stop-color="var(--ridge-far)"/></linearGradient>
        <linearGradient id="valleyInk" x2="0" y2="1"><stop stop-color="var(--hill-etch)" stop-opacity=".64"/><stop offset=".76" stop-color="var(--ridge-near)" stop-opacity=".03"/></linearGradient>
        <linearGradient id="glazedTiles" x2="0" y2="1"><stop stop-color="var(--gate-shadow)"/><stop offset=".72" stop-color="var(--roof-face)"/><stop offset="1" stop-color="var(--gate-shadow)"/></linearGradient>
        <linearGradient id="cityStone" x2=".07" y2="1"><stop stop-color="var(--gate-stone)"/><stop offset=".73" stop-color="var(--gate-stone)"/><stop offset="1" stop-color="var(--bridge)"/></linearGradient>
        <linearGradient id="moatInk" x2="0" y2="1"><stop stop-color="var(--ridge-near)"/><stop offset=".4" stop-color="var(--bridge)"/><stop offset="1" stop-color="var(--gate-shadow)"/></linearGradient>
        <linearGradient id="sunSilk" x2=".1" y2="1"><stop stop-color="var(--lamp-light)"/><stop offset=".78" stop-color="var(--sun-core)"/></linearGradient>
        <radialGradient id="orbGlow"><stop stop-color="var(--sun-core)" stop-opacity=".52"/><stop offset="1" stop-color="var(--sun-core)" stop-opacity="0"/></radialGradient>
        <radialGradient id="lampGlow"><stop stop-color="var(--lamp-light)" stop-opacity=".87"/><stop offset="1" stop-color="var(--lamp-light)" stop-opacity="0"/></radialGradient>
        <pattern id="brickCourses" width="12" height="7" patternUnits="userSpaceOnUse"><path d="M0 .5h12m-12 3.5h12M2 .5V4m6 0v3" fill="none" stroke="var(--gate-shadow)" opacity=".4" stroke-width=".6"/><path d="M3 1.3h5m1 3.5h2" stroke="var(--mist)" opacity=".35" stroke-width=".6"/></pattern>
        <g id="ruyiCloud" fill="none" stroke="currentColor" stroke-linecap="round">
          <path d="M-6 10h27c7 0 6-8 1-6-2 1 0 3 1 2m-5 1c-4-6 6-12 12-6 1-10 17-11 18-2 1 7-9 8-9 3 0-3 4-3 4-1m9 3h21m-44 6h25c6 0 6-5 2-5h-4M7 14h14"/>
          <path d="M-21 7H9m2 0h4m12 0h11c-7-4-1-13 6-11m15 1h14M34 14h33m3 0h5" stroke-width=".6"/>
        </g>
        <g id="hillsidePine" fill="var(--gate-shadow)">
          <path d="M-1 0Q2-14 0-29Q4-15 1 0ZM0-24l-3 1-3-.6-2 1 3-3 2 .3 3-4 3 3 4 1 1 2-5-1-1 2Z"/>
          <path d="M1-13l-7-3-7 .3 3-2 1-2 3 1 2-2 5 3 5-4 4 2 2 .1 2 3-7-.5-6 3ZM-1-6l-7-3-8 .3 4-3 2 .4 4-2 5 3 5-3 6 1 1 1 3 .2 2 2-9-.8Z"/>
        </g>
        <g id="eaveLantern"><circle cy="8" r="14" fill="url(#lampGlow)"/>
          <path d="M0 0v4m0 9v4m-1 1h2" stroke="var(--lamp-trim)" stroke-width="1"/>
          <path d="M0 15l-1.2 5h2.4Z" fill="var(--lamp-body)"/>
          <ellipse cy="8" rx="4.2" ry="5.1" fill="var(--lamp-body)" stroke="var(--lamp-trim)" stroke-width=".7"/>
          <path d="M-2.4 3.5h4.8m-4.8 9h4.8M-1 4q-2 4 0 8m2 0q2-4 0-8" fill="none" stroke="var(--lamp-trim)" stroke-width=".75"/>
        </g>
        <g id="windowBay">
          <rect x="2" width="10" height="14" fill="var(--gate-shadow)"/>
          <path d="M3 5h8v8H3Z" fill="var(--lamp-light)" class="lattice-light"/>
          <path d="M7 4v10M2 8h10M2 11h10M4 5v3m6-3v3" fill="none" stroke="var(--gate-wood)" stroke-width=".87"/>
          <path d="M0 6v8m-3-9h6m-8-2h10" stroke="var(--gate-shadow)" stroke-width="1.25"/>
          <path d="M-2 6h4M0 7v6" stroke="var(--gate-trim)" opacity=".72" stroke-width=".8"/>
        </g>
        <g id="cityPortal">
          <path d="M-17 20V0a17 17 0 0 1 34 0v20" fill="var(--bridge)" stroke="var(--gate-trim)" stroke-width="1.6"/>
          <path d="M-15 16V0a15 15 0 0 1 30 0v16" fill="none" stroke="var(--gate-shadow)" stroke-width="2.8" stroke-dasharray=".7 3.6" opacity=".62"/>
          <path d="M-13 20V0a13 13 0 0 1 26 0v20" fill="var(--gate-shadow)" stroke="var(--gate-trim)" stroke-width=".95"/>
          <path d="M-20 0h6m28 0h6" stroke="var(--gate-trim)" stroke-width="1.5"/>
        </g>
        <g id="stoneArch" fill="none">
          <path d="M-19 4V0a19 19 0 0 1 38 0v4" stroke="var(--gate-shadow)" stroke-width="3.5"/>
          <path d="M-20 4V0a20 20 0 0 1 40 0v4" stroke="var(--gate-trim)" stroke-width="1.1"/>
          <path d="M-19 4V0a19 19 0 0 1 38 0v4" stroke="var(--gate-wood)" stroke-width="2.2" stroke-dasharray="3.8 .9"/>
          <path d="M-27-1h6m-4-20v8" stroke="var(--gate-trim)" stroke-width="1.1"/>
        </g>
      </defs>
      ${renderSkyDialSvg()}
      <g transform="translate(0 14)" stroke-linejoin="round" stroke-linecap="round">
      <g class="scene-sun" transform="translate(303 57)">
        <circle r="59" fill="url(#orbGlow)"/>
        <g fill="none" stroke="var(--sun-core)" opacity=".74">
          <circle r="24" stroke-width=".86"/><circle r="27" stroke-width=".55"/>
          <circle r="32" stroke-width=".6" stroke-dasharray="1 3.19"/>
          ${repeat(16,i => `<path transform="rotate(${i*22.5})" d="M-1-25Q2-28 0-32Q3-30 1-26Z" fill="var(--sun-core)" stroke-width=".25"/>`)}
        </g>
        <circle r="21" fill="var(--sun-core)"/><circle r="21" fill="url(#sunSilk)" opacity=".58"/>
        <path d="M-20-2a20 20 0 0 1 38-7" fill="none" stroke="var(--mist)" stroke-width=".75"/>
        <path d="M-46 7h37l-3 1h-25m65 2H11l2 1h25m-64 4H6l-5 1h-27" fill="var(--mist)" opacity=".64"/>
      </g>
      <g class="scene-night-sky" fill="var(--starlight)">
        ${stars}<g class="star-chart" fill="none" stroke="var(--starlight)">
          <path d="M340 42Q410 -4 521 14m-188 38q89-45 171-24" stroke-width=".5" opacity=".27"/>
          <path d="M${dipper.map(p => p.join(' ')).join(' L')} L444 24" stroke-width=".88" opacity=".84"/>
        </g>
        ${dipper.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4" opacity=".15"/><path transform="translate(${x} ${y})" d="M-3 0l2-1 1-2 1 2 2 1-2 1-1 2-1-2Z"/>`).join('')}
        <g class="scene-moon" transform="translate(303 55)">
          <circle r="51" fill="url(#lampGlow)" opacity=".32"/><circle r="29" stroke="var(--moon)" fill="none" stroke-width=".6" opacity=".62"/>
          <path d="M9-22a24 24 0 1 0 15 31A21 21 0 0 1 9-22Z" fill="var(--moon)"/>
        </g>
        <path d="m559 28 1.3 4.3 4.3 1.3-4.3 1.3-1.3 4.3-1.3-4.3-4.3-1.3 4.3-1.3Z"/>
      </g>
      <g class="cloud-ink"><use href="#ruyiCloud" transform="translate(208 43) scale(.82)"/><use href="#ruyiCloud" transform="translate(331 60) scale(.62)"/><use href="#ruyiCloud" transform="translate(525 17) scale(.86)"/></g>
      <g fill="var(--hill-etch)" opacity=".8"><path d="M354 34q5-1 9 2 4-6 11-6-7 1-10 9-4-4-10-5m-14 10q4-1 7 1 3-4 8-4-5 2-8 7-2-3-7-4"/></g>
      <path d="M0 146q48-10 74-27l11 2 16-10 6-1 20-17 9 1 11 5 9-3 15-11 12-4 13 4 10-4 16-13 8 4 10-3 9 5 6 1 17 13 11-5 11 6 15 15 14-5 29 14 26-18 21 1 28-25 16-5 16 12 21-10 23 15 20-7 20-22 9 2 17-16 8 3 10-12 8 6 9-1q17 8 36 26v138H0Z" fill="url(#hillMist)"/>
      <path d="M77 135l50-42-8 15-9 7-3 8-15 5zm76-13 69-54-9 20-12 8-8 13zm79-31 8-22 16 13-15-5zm22 24 29-32-14 29zm267-33 48-42-13 22-9 4zm36-5 30-46-7 18-11 11zm28-17 19-24 9 6-7 1z" fill="url(#valleyInk)" opacity=".64"/>
      <g fill="none" stroke="var(--hill-etch)" stroke-width=".72" opacity=".62">
        <path d="M85 126l13-9 9-4 18-16m-11 14 4-3m42-10 19-13m-8 20 25-17m-21 23 21-20 9-5 15-15-8 13-6 4m16-13-6 11m11-3 4-7 9-4m14 43 12-17 6-6m267-24 12-8 15-16-10 15m8 8 10-16 7-5 5-12m0 5-3 9m9-3 11-7 16 12"/>
        <path d="M91 123l19-11m70-10 11-9m5 3 12-9m-9 11 9-7m-5 10 8-10m-3 11 12-17m328-24 15-9m6 6 9-13m13 6 10-10" stroke-dasharray="3 2"/>
      </g>
      <path d="M0 163 47 154 75 139 99 146 124 126 146 134 172 115 184 119 193 114 211 95 216 94 229 99 243 89 249 94 257 98 265 95 288 116 299 109 330 123 350 110 378 121 401 107 427 111 452 90 473 102 498 87 508 90 537 71 549 75 563 64 582 84 594 80 610 91 629 72 640 79V200H0Z" fill="url(#slopeInk)"/>
      <path d="M131 147l41-32-10 16-12 4zm26-2 34-25 25-26-7 13-15 8-8 15zm33-5 53-51-9 23-15 4-9 11zm41 0 34-45-5 18 11 9zm292-43 40-33-11 18zm75 11 31-36-7 18z" fill="url(#valleyInk)"/>
      <path d="M110 139l14-13 15 5m25-9 8-7 12 4 9-5 18-19 5-1 13 5 14-10 14 9 8-3 12 11m273-31 13-11 19 20 12-4m22 5 13-13" fill="none" stroke="var(--mist)" opacity=".71" stroke-width=".92"/>
      <path d="M130 147l40-29-13 16m9 1 28-20 15-15-10 12-9 7m23-19-5 10-14 12-6 10m20-11 33-29-9 12-1 6-15 9-5 5m32-28-5 10m15-4-8 14m18-16 16 16m6 4 13-8m40 16 12-15 10 4m163-20 37-29-14 18-15 9m34-24 13 14m1 5 9 5m14 1 21-14" stroke="var(--hill-etch)" fill="none" stroke-width=".86"/>
      <path d="M-5 156q77-16 118-12t98-9q45-11 91-7t81-5q38-10 75-6t102-7q38-8 94-4v12q-40-4-92 8t-98 3q-45-4-86 6t-85 8q-49-3-96 8t-102 7q-43-3-100 11Z" fill="var(--mist)" opacity=".55"/>
      <path d="M55 141q59-13 96-10t104-6q-55 9-91 8t-109 8m157-1q52-14 134-6-90-5-134 6m335-25q63-21 99-15-27-2-99 15" fill="var(--mist)" opacity=".8"/>
      <g class="cloud-ink"><use href="#ruyiCloud" transform="translate(65 109) scale(.79)"/><use href="#ruyiCloud" transform="translate(245 111) scale(.88)"/><use href="#ruyiCloud" transform="translate(579 96) scale(.64)"/></g>
      <path d="M0 185q57-19 111-11t109-9q65-22 115-9t110-8q55-23 110-12t85-6v70H0Z" fill="var(--ridge-near)"/>
      <path d="M190 173Q290 137 370 150T540 147Q595 154 650 133V205H190Z" fill="var(--hill-etch)" opacity=".6"/>
      <g opacity=".84">${pines.map(([x,y,s])=>`<use href="#hillsidePine" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}</g>
      <path d="M0 172H640V200H0Z" fill="url(#moatInk)"/>
      <path d="M42 187h71m-47 4h81m10-4h136m-66 4h79m-80-8h95m-112-2h41m-32 4h44M58 197h92m16 0h83m76-7h30" fill="none" stroke="var(--mist)" stroke-width=".85" opacity=".56"/>
      <path d="M275 182v-16h15v4h7v-4h10v4h7v-4h10v4h7v-4h10v4h7v-4h18l8 18Zm289 1v-17h10v4h7v-4h10v4h7v-4h10v4h7v-4h10v4h7v-4h11v17Z" fill="var(--gate-stone)" stroke="var(--gate-shadow)" stroke-width="1.4"/>
      <path d="M365 150l15-4h169l19 4 13 43H351Z" fill="url(#cityStone)" stroke="var(--gate-shadow)" stroke-width="1.35"/>
      <path d="M365 150l15-4h169l19 4 13 43H351Z" fill="url(#brickCourses)"/>
      <path d="M365 150h203m-207 4h211M380 146l-11 43m185-43 10 42" fill="none" stroke="var(--gate-shadow)" stroke-width="1" opacity=".75"/>
      <use href="#cityPortal" transform="translate(413 179) scale(.73)"/><use href="#cityPortal" transform="translate(519 179) scale(.73)"/><use href="#cityPortal" transform="translate(466 174)"/>
      <path d="M455 194v-20a11 11 0 0 1 22 0v20Z" fill="var(--gate-wood)"/>
      <path d="M466 163v30m-10-18h20m-19-4h18" stroke="var(--gate-shadow)" stroke-width="1.5"/>
      <path d="M459 166v8m4-10v10m6-10v10m4-8v8m-17 1h20M457 178h7m4 0h7" fill="none" stroke="var(--gate-trim)" stroke-width=".72"/>
      <path d="M457 181h18m-18 3h18m-18 3h18" stroke="var(--gate-trim)" stroke-dasharray=".4 3.1" stroke-width="1.1"/>
      ${bays(76,9,14)}${bays(98,11,14)}${bays(123,13,14)}
      <path d="M374 140h184v7H374Z" fill="var(--gate-shadow)"/>
      <path d="M374 141h184m-184 5h184m-193 4h202" fill="none" stroke="var(--gate-trim)" stroke-width="1.6"/>
      <path d="${repeat(21,i=>`M${376+i*9} 140v6`)}" stroke="var(--gate-stone)" stroke-width="2.2"/>
      ${roof(56,31,84,21)}${roof(81,51,102,19)}${roof(104,59,117,19)}
      ${lanterns}
      <g stroke-width="1">
        <path d="M-20 167h378v34H-20Z ${piers}" fill-rule="evenodd" fill="var(--bridge)"/>
        ${arches}
        <path d="M-10 162h366v7H-10Z" fill="var(--gate-stone)" stroke="var(--gate-shadow)" stroke-width="1.25"/>
        <path d="M-10 163h366m-366 4h366" fill="none" stroke="var(--gate-trim)"/>
        <path d="M-10 165h366" stroke-dasharray="3 3" stroke="var(--gate-shadow)" opacity=".68"/>
        <g class="scroll-train" transform="translate(32 137)">
          <path d="M8 21h197l-5 3H14Z" fill="var(--gate-shadow)"/>
          <path d="M2 19Q12 5 26 5h150q10 0 18 5l15 8q4 2 2 4H1Z" fill="var(--train-shell)" stroke="var(--gate-shadow)" stroke-width="1.1"/>
          <path d="M5 17.5h201l4 2.5H3Z" fill="var(--train-stripe)"/>
          <path d="M9 14.6Q15 8 25 8l-3 6.6ZM187 8.6q4 1 14 6h-11Z" fill="var(--gate-shadow)"/>
          <g fill="var(--train-glass)">${[37,84,131].map(x=>repeat(5,j=>'<rect x="'+(x+7.65*j)+'" y="8.5" width="6" height="5.7" rx=".95"/>')).join('')}</g>
          ${[27,74,121,168].map(x=>'<g transform="translate('+x+' 7.5)"><rect width="7.8" height="13.4" rx=".65" fill="var(--train-shell)" stroke="var(--gate-shadow)" stroke-width=".59"/><path d="M3.9 0v13" stroke="var(--gate-shadow)" stroke-width=".5"/><path d="M1 1h2v5H1zm3.8 0h2v5h-2z" fill="var(--train-glass)"/></g>').join('')}
          <path d="M72.8 6v15m47-15v15M26 6h151" fill="none" stroke="var(--gate-shadow)" stroke-width=".56" opacity=".64"/>
          <path d="M42 4.8l1.6-1.6h12l1.6 1.6m32 0 1.6-1.6h12l1.6 1.6m32 0 1.6-1.6h12l1.6 1.6" stroke="var(--gate-shadow)" stroke-width=".55" fill="var(--train-shell)"/>
          <path d="M207 18h2M5 18h2" stroke="var(--lamp-light)" stroke-width="1.55"/>
        </g>
      </g>
      <path d="M0 198q45-3 81 0t81 0q44-3 95-1t109-3q46-6 85-3t76-1q44-6 70-3t43-1v14H0Z" fill="var(--gate-shadow)"/>
      <path d="M34 196h24m8 1h20m82-1h11m43 0h44m95-4h13m167-6h31m-19 2h47" stroke="var(--gate-trim)" stroke-width=".85" opacity=".84"/>
      </g>
    </svg>`;
  }

  const jadeShapes = {
    '△': 'M16 3.8 29.4 26.8H2.6Z',
    '□': 'M4.6 4.6H27.4V27.4H4.6Z',
    '○': 'M16 3.5a12.5 12.5 0 1 1 0 25 12.5 12.5 0 0 1 0-25Z',
    '◇': 'M16 2.4 29.6 16 16 29.6 2.4 16Z',
    '☆': 'M16 2.4 20 10.8 29.2 12 22.5 18.6 24.2 28 16 23.5 7.8 28 9.5 18.6 2.8 12 12 10.8Z',
    '✙': 'M11 3H21V11H29V21H21V29H11V21H3V11H11Z'
  };
  function renderSymSvg(sym) {
    const path = jadeShapes[sym];
    if (!path) return '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="27" height="27" class="sym-icon" role="img" aria-label="${sym === '✙' ? '医疗十字' : sym}">
      <path d="${path}" fill="currentColor" fill-opacity=".13" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="${path}" transform="translate(3.52 3.52) scale(.78)" fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>
    </svg>`;
  }

  function punchedPaper(width, height) {
    return `<rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="5" fill="var(--paper)" stroke="var(--rule)"/>
      <path d="M11 8H${width - 11}M11 ${height - 8}H${width - 11}" stroke="var(--edge)" stroke-width="3" stroke-dasharray="1 10" stroke-linecap="round"/>`;
  }

  function ticketStation(x, y, { doubleRing = true, name = '', boxes = 0, signed = false, lane = 1 } = {}) {
    return `<g class="ticket-bead" data-lane="${lane}" transform="translate(${x} ${y})">
      <circle r="7" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.3"/>
      ${doubleRing ? '<circle r="3.25" fill="none" stroke="var(--ink)" stroke-width="1.5"/>' : ''}
      ${signed ? '<text y="-13" fill="var(--vermilion)" text-anchor="middle" font-size="20">★</text>' : ''}
      ${boxes ? `<text y="${name ? -13 : 24}" text-anchor="middle" fill="var(--ink)" font-size="15">${'□'.repeat(boxes)}</text>` : ''}
      ${name ? `<text y="23" text-anchor="middle" fill="var(--ink)" font-size="15">${name}</text>` : ''}
    </g>`;
  }

  function drawElbow(startX, y, turnX, nextY) {
    return `<path class="doubleRing-elbow" d="M${startX} ${y}H${turnX}V${nextY}h17m-5 -4 5 4-5 4"
      fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  function ticketRide(startX, endX, y, direct = false) {
    const middle = (startX + endX) / 2;
    return `<path d="M${startX} ${y}H${endX}" stroke="var(--ink)" stroke-width="${direct ? 2.5 : 1.8}"/>
      ${direct ? `<path class="ticket-solid" d="M${endX - 18} ${y - 5}l10 5-10 5Z" fill="var(--ink)"/>`
        : `<path class="ticket-flow" d="m${middle-3} ${y-3.4} 4.4 3.4-4.4 3.4" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`}`;
  }

  const ticketExamples = {
    青龙: {
      stops: ['石佛营', '朝阳公园', '望京', '东湖渠'], single: [0, 3], boxes: [3, 0, 0, 0], star: 2,
      legs: ['—', '↳──▶', '—']
    },
    白虎: {
      stops: ['枣营', '朝阳公园', '团结湖', '工人体育场'], single: [0], boxes: [2, 0, 0, 0], star: 3,
      legs: ['—', '↳──▶', '—']
    },
    朱雀: {
      stops: ['柳芳', '东直门', '雍和宫', '鼓楼大街'], single: [0], boxes: [2, 0, 3, 0], star: 3,
      legs: ['—', '↳—', '──▶']
    },
    玄武: {
      stops: ['海淀黄庄', '知春路', '五道口', '上地'], single: [2, 3], boxes: [0, 3, 0, 0], star: 2,
      legs: ['↳──▶', '↳—', '—']
    }
  };

  function renderTicketExampleSvg(kind) {
    const title = ({A: '青龙', B: '白虎', C: '朱雀', D: '玄武'})[kind] || kind;
    const ticket = ticketExamples[title];
    if (!ticket) return '';
    const xs = [44, 139, 234, 329];
    let y = 66, lane = 1;
    let track = '', beads = '', notation = '';
    ticket.stops.forEach((name, i) => {
      const leg = i ? ticket.legs[i - 1] : '';
      if (leg) {
        let start = xs[i - 1];
        if (leg.startsWith('↳')) {
          const turn = start + 36;
          track += drawElbow(start, y, turn, y + 35);
          start = turn + 21;
          y += 35;
          lane++;
        }
        track += ticketRide(start, xs[i], y, leg.endsWith('▶'));
      }
      const doubleRing = !ticket.single.includes(i);
      const signed = i === ticket.star;
      const boxes = ticket.boxes[i];
      beads += ticketStation(xs[i], y, {name, doubleRing, signed, boxes, lane});
      notation += `${leg ? ' ' + leg + ' ' : ''}${doubleRing ? '◎' : '○'}${'□'.repeat(boxes)}${signed ? '★' : ''}`;
    });
    const answer = ticket.stops[ticket.star];
    return `<svg class="calibration-ticket" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 205" role="img" aria-label="${title}，${notation}，${ticket.stops.join('、')}，＝ ${answer}。细线上的小箭头同向顺行。">
      ${punchedPaper(380, 205)}
      <path d="M17 20v15" stroke="var(--vermilion)" stroke-width="2.6"/>
      <text x="27" y="34" font-family="var(--serif)" font-weight="700" font-size="20" fill="var(--ink)">${title}</text>
      ${track}${beads}
      <path d="M15 168H365" stroke="var(--edge)" stroke-dasharray="2 3"/>
      <text x="190" y="189" font-family="var(--serif)" font-weight="700" font-size="17" text-anchor="middle" fill="var(--ink)">＝ ${answer}</text>
    </svg>`;
  }

  function renderMainTapeSvg(hole = 7) {
    const origin = `始于「${hole === 4 ? 4 : 7}」`;
    return `<svg class="main-tape" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 212" role="img" aria-label="${origin}">
      <title>${origin}</title>
      <desc>◎ ↳──▶ ◎□□ — ◎ ↳— ◎□□ ↳— ◎★ — ◎。细线上的小箭头同向顺行。</desc>
      ${punchedPaper(640, 212)}
      <rect x="479" y="20" width="140" height="40" fill="none" stroke="var(--rule)" stroke-width=".9"/>
      <path d="M479 31V20h13m114 40h13V49" fill="none" stroke="var(--vermilion)" stroke-width="2.5"/>

      <text class="ticket-origin" x="549" dx="7.33" y="47.4" text-anchor="middle" font-size="25" font-family="var(--serif)" font-weight="700" fill="var(--ink)">${origin}</text>
      ${drawElbow(41, 34, 85, 77)}${ticketRide(107, 208, 77, true)}${ticketRide(208, 284, 77)}
      ${drawElbow(284, 77, 325, 121)}${ticketRide(347, 405, 121)}
      ${drawElbow(405, 121, 448, 171)}${ticketRide(470, 524, 171)}${ticketRide(524, 600, 171)}
      ${ticketStation(41, 34)}${ticketStation(208, 77, { lane: 2, boxes: 2 })}${ticketStation(284, 77, { lane: 2 })}
      ${ticketStation(405, 121, { lane: 3, boxes: 2 })}${ticketStation(524, 171, { lane: 4, signed: true })}${ticketStation(600, 171, { lane: 4 })}
    </svg>`;
  }

  const trace = 'A1 A2 A3 A4 A5 B5 C5 D5 E5 E4 E3 E2 E1 D1 D2 D3 C3 ';
  const north = ['NORTH', 'OUTOE', 'SOSHA', 'HWENS', 'TUOST'];
  const east = ['EASTS', 'SWHAO', 'RETHU', 'NORUT', 'TSEWH'];
  const snakeExamples = [
    {dir:'北', rows:north, path:trace+'B3', lamps:'A3 B2 D4',     answer:'天通苑北'},
    {dir:'北', rows:north, path:trace+'B3', lamps:'A3 B2 D5',     answer:'天通苑'},
    {dir:'東', rows:east,  path:trace+'B3', lamps:'A3 B2 D5 E2',  answer:'天通苑南'},
    {dir:'東', rows:east,  path:trace+'C4', lamps:'A3 B2 D5 E2',  answer:'杨庄'}
  ];

  function renderSnakeExampleSvg(index) {
    const example = snakeExamples[index];
    if (!example) return '';
    const {dir, rows, path, lamps, answer} = example;
    const center = cell => [29 + (Number(cell[1]) - 1) * 30, 27 + (cell.charCodeAt(0) - 65) * 30];
    const lampCells = new Set(lamps.split(' '));
    const letters = rows.map((row, r) => Array.from(row, (letter, c) => {
      const cell = String.fromCharCode(65 + r) + (c + 1);
      const [x, y] = center(cell);
      return `<text class="snake-letter" data-cell="${cell}" x="${x}" y="${y + 6}">${letter}</text>
        ${lampCells.has(cell) ? `<circle data-lamp="${cell}" cx="${x + 9}" cy="${y - 9}" r="3.55" fill="var(--vermilion)" stroke="var(--paper)" stroke-width=".8"/>` : ''}`;
    }).join('')).join('');
    const points = path.split(' ').map(cell => center(cell).join(',')).join(' ');
    return `<svg xmlns="http://www.w3.org/2000/svg" class="snake-mini" viewBox="0 0 178 197" role="img" aria-label="${dir}，＝ ${answer}">
      <desc>${rows.join(' / ')}。连线 ${path}。● ${lamps}。</desc>
      <rect x="1" y="1" width="176" height="195" rx="3" fill="var(--paper)" stroke="var(--rule)"/>
      <path d="M14 12h150v150H14Z M44 12v150m30-150v150m30-150v150m30-150v150 M14 42h150m-150 30h150m-150 30h150m-150 30h150" fill="none" stroke="var(--edge)"/>
      <polyline points="${points}" fill="none" stroke="var(--accent)" stroke-opacity=".48" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M41 23l5 4-5 4" fill="none" stroke="var(--accent)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <g text-anchor="middle" fill="var(--ink)">${letters}</g>
      <text class="mini-caption" x="89" y="185" text-anchor="middle" font-family="var(--serif)" font-size="15.5" font-weight="700" fill="var(--ink)"><tspan font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK TC, sans-serif" fill="var(--accent)">${dir}</tspan> · ${answer}</text>
    </svg>`;
  }

  return Object.freeze({
    renderDeSealLogo, renderMetaQuestionSvg, renderStemSealSvg, makeWaterStains,
    renderSymSvg, renderTicketExampleSvg, renderMainTapeSvg, renderSkyDialSvg, orientSkyDial,
    renderSnakeExampleSvg, snakeExamples, renderWorldToggleSvg, renderTitleOrbSvg, renderScrollSceneSvg
  });
})();
