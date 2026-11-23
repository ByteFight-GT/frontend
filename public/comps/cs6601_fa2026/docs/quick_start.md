[//]: # (Competition-specific dates and URLs in double braces are filled in by the quick-start page.)

Getting started

# Build and submit your first ByteFight bot

Follow this path from a fresh machine to a submitted bot.

## Start-to-submit workflow

1. **Create an account and team**

   Sign up/Login at [bytefight.org/signup](https://bytefight.org/signup), then create or join a team from the competition sidebar. You need a team before you can submit a bot even though the competition is solo. {{join_team_url}}

2. **Install Python**

    Install Python 3.12 from [here](https://www.python.org/downloads/release/python-31210/) by scrolling down on that page and clicking on the link corresponding to your operating system. Versions other than 3.12 will not work. Make sure to check the box that says "Add Python to PATH" during installation.

        Python virtual environments (including `venv` and `conda`) may be useful if other versions of Python exist on your system, but they are not required.

    Once you have installed Python, make sure this Python installation is the one you are using when you run Battlecode (you can check the version with `python --version`).

3. **Download the player files and client**

   Download player_files.zip and the client build for your operating system. The bundle includes the sample bot, game code, and local docs. You can download them through the resources page.

4. **Setup the Client**

    This would require you to have Python.

    **For Mac users, the Client may not work without a virtual environment.** Windows and Linux users can also optionally use virtual environments.

    Setting up this year's game will use a virtual environment manager: venv comes standard with python, but you may feel free to install and use other managers such as virtualenv or conda if you want.

    For Mac/UNIX when using venv
    `python3 -m venv .venv` and then `source .venv/bin/activate`

    For Windows
    `py -m venv .venv` and then `.venv\Scripts\activate`

    Now you have two options, either to run the game - via our GUI client or via terminal.

    GUI Client

    Download the relevant GUI client for your OS from this page on the website.

    Note for MacBook Users: to open the client, you will need to bypass security. 
    
    Type this in your terminal.

    `xattr -dr com.apple.quarantine 'Bytefight App.app'`

    Or if you put it in the Applications folder

    `xattr -dr com.apple.quarantine '/Applications/Bytefight App.app'`

    Here you need to follow the setup instruction. The gist of which is to enter the python location (python can be used but if that doesn't work, you may need to create a virtual environment and find the python location using the below method)
    
    **Windows venv**

    ```
    <creation-directory>\<venv>\Scripts\python.exe
    <creation-directory>\<venv>\Scripts\python.exe
    ```

    **MAC/Linux venv**

    ```
    <creation-directory>/<venv>/bin/python
    <creation-directory>/<venv>/bin/python
    ```

    **Windows conda**

    ```
    C:\Users\<User>\miniconda3\envs\<venv>\python.exe
    C:\Users\<User>\anaconda3\envs\<venv>\python.exe
    ```

    **MAC/Linux conda**

    ```
    /Users/<user>/miniconda3/envs/<venv>/bin/python
    /Users/<user>/anaconda3/envs/<venv>/bin/python
    /opt/miniconda3/envs/<venv>/bin/python
    ```

    Next to import the bots you can either use the Import Bots button in the Game Runner tab and then select the folder which has the `__init__.py` and `controller.py` or you can go to the Config tab and set the bots directory. This should be the directory that will contain the several agents.

4. **Start from the sample bot**

   Copy the sample player into your own workspace. Your bot should implement init and play, then return an `Action` each turn which has moves and an optional defuse.

5. **Test locally**

   Open the client, load your bot, and run local games against yourself, sample bots, or other bots you have written.

6. **Submit a zip**

   Zip the files your bot needs, upload the zip to the website {{submissions-url}}, and keep the validated bot selected as your current submission.

## Check your Python install

After installing Python, open a terminal and make sure one of these commands works before moving on to the client.

```shell
python --version
python -m pip install --upgrade pip

# Windows launcher alternative
py --version
py -m pip install --upgrade pip
```

## Ready to compete?

- [Open resources]({{downloads-url}})
- [Open competition docs]({{docs-url}})
- [Go to submissions]({{submissions-url}})
