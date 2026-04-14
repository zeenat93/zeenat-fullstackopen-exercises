sequenceDiagram
    participant browser
    participant server

    Note right of browser: Zeenat writes a note and clicks Save
    Note right of browser: JavaScript adds the new note to the list locally and rerenders it

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    Note left of server: Server saves the new note
    server-->>browser: 201 Created (Confirmation)
    deactivate server